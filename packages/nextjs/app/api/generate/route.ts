import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { createThirdwebClient } from "thirdweb";
import { facilitator, settlePayment } from "thirdweb/x402";
import { arbitrumSepolia } from "thirdweb/chains";

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Initialize thirdweb client for x402
const thirdwebClient = createThirdwebClient({ 
  secretKey: process.env.THIRDWEB_SECRET_KEY || "" 
});

const thirdwebX402Facilitator = facilitator({
  client: thirdwebClient,
  serverWalletAddress: process.env.SERVER_WALLET_ADDRESS || "0x0000000000000000000000000000000000000000",
});

// Types
interface GenerateRequest {
  prompt: string;
}

interface GenerateResponse {
  success: boolean;
  previewURL?: string;
  tokenURI?: string;
  error?: string;
}

interface APIError {
  error: string;
  code: string;
  details?: unknown;
  timestamp: string;
}

// Input validation
function validatePrompt(prompt: string): { isValid: boolean; error?: string } {
  if (!prompt || typeof prompt !== 'string') {
    return { isValid: false, error: 'Prompt is required and must be a string' };
  }
  
  if (prompt.trim().length === 0) {
    return { isValid: false, error: 'Prompt cannot be empty' };
  }
  
  if (prompt.length > 1000) {
    return { isValid: false, error: 'Prompt must be less than 1000 characters' };
  }
  
  return { isValid: true };
}

// Upload to Pinata IPFS
async function uploadToPinata(file: File): Promise<string> {
  const pinataApiKey = process.env.PINATA_API_KEY;
  const pinataSecretKey = process.env.PINATA_SECRET_KEY;
  
  if (!pinataApiKey || !pinataSecretKey) {
    throw new Error('Pinata API keys not configured');
  }

  const formData = new FormData();
  formData.append('file', file);
  
  const metadata = JSON.stringify({
    name: file.name,
    keyvalues: {
      uploadedBy: 'PromptMint',
      timestamp: new Date().toISOString()
    }
  });
  formData.append('pinataMetadata', metadata);

  const response = await fetch('https://api.pinata.cloud/pinning/pinFileToIPFS', {
    method: 'POST',
    headers: {
      'pinata_api_key': pinataApiKey,
      'pinata_secret_api_key': pinataSecretKey,
    },
    body: formData,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Pinata upload failed: ${response.status} ${errorText}`);
  }

  const result = await response.json();
  return result.IpfsHash;
}

// Download image and convert to File
async function downloadImageAsFile(imageUrl: string, filename: string): Promise<File> {
  const response = await fetch(imageUrl);
  if (!response.ok) {
    throw new Error(`Failed to download image: ${response.statusText}`);
  }
  
  const blob = await response.blob();
  return new File([blob], filename, { type: blob.type });
}

// Upload to IPFS
async function uploadToIPFS(imageUrl: string, prompt: string): Promise<{ previewURL: string; tokenURI: string }> {
  // Download the image
  const imageFile = await downloadImageAsFile(imageUrl, 'generated-image.png');
  
  // Upload image to IPFS
  const imageCid = await uploadToPinata(imageFile);
  const imageIPFSUrl = `ipfs://${imageCid}`;
  
  console.log('Image uploaded to IPFS:', imageIPFSUrl);
  
  // Create NFT metadata
  const metadata = {
    name: `AI Generated Art: ${prompt.substring(0, 50)}${prompt.length > 50 ? '...' : ''}`,
    description: `AI-generated artwork created from the prompt: "${prompt}"`,
    image: imageIPFSUrl,
    attributes: [
      {
        trait_type: "Generation Method",
        value: "DALL-E-3"
      },
      {
        trait_type: "Created At",
        value: new Date().toISOString().split('T')[0]
      },
      {
        trait_type: "Prompt Length",
        value: prompt.length.toString()
      }
    ],
    prompt: prompt,
    created_at: new Date().toISOString(),
    generated_by: "PromptMint"
  };
  
  // Upload metadata to IPFS
  const metadataFile = new File(
    [JSON.stringify(metadata, null, 2)],
    'metadata.json',
    { type: 'application/json' }
  );
  
  const metadataCid = await uploadToPinata(metadataFile);
  const tokenURI = `ipfs://${metadataCid}`;
  
  console.log('Metadata uploaded to IPFS:', tokenURI);
  
  // Create preview URL
  const previewURL = `https://ipfs.io/ipfs/${imageCid}`;
  
  return {
    tokenURI,
    previewURL
  };
}

// Error response helper
function createErrorResponse(error: string, code: string, status: number, details?: unknown): NextResponse<APIError> {
  return NextResponse.json(
    {
      error,
      code,
      details,
      timestamp: new Date().toISOString(),
    },
    { status }
  );
}

export async function POST(request: NextRequest) {
  try {
    // Get payment data from headers
    const paymentData = request.headers.get("x-payment");
    const resourceUrl = `${request.nextUrl.origin}/api/generate`;

    // Settle payment using x402 protocol
    const paymentResult = await settlePayment({
      resourceUrl,
      method: "POST",
      paymentData,
      payTo: process.env.SERVER_WALLET_ADDRESS || "0x0000000000000000000000000000000000000000",
      network: arbitrumSepolia,
      price: "$0.05", // 每次生成收费 $0.05
      facilitator: thirdwebX402Facilitator,
    });

    // If payment is required or failed, return payment response
    if (paymentResult.status !== 200) {
      return Response.json(paymentResult.responseBody, {
        status: paymentResult.status,
        headers: paymentResult.responseHeaders,
      });
    }

    // Payment successful, proceed with image generation
    console.log("✅ Payment verified, proceeding with generation");

    // Check if OpenAI API key is configured
    if (!process.env.OPENAI_API_KEY) {
      console.error('OPENAI_API_KEY is not configured');
      return createErrorResponse(
        'Image generation service is not configured',
        'MISSING_API_TOKEN',
        500
      );
    }

    // Parse request body
    let body: GenerateRequest;
    try {
      body = await request.json();
    } catch (error) {
      return createErrorResponse(
        'Invalid JSON in request body',
        'INVALID_JSON',
        400,
        error
      );
    }

    // Validate input
    const validation = validatePrompt(body.prompt);
    if (!validation.isValid) {
      return createErrorResponse(
        validation.error!,
        'INVALID_PROMPT',
        400
      );
    }

    console.log('Generating image for prompt:', body.prompt);

    // Generate image using OpenAI DALL-E-3
    const response = await openai.images.generate({
      model: "dall-e-3",
      prompt: body.prompt,
      n: 1,
      size: "1024x1024",
      quality: "standard",
      response_format: "url",
    });

    // Validate OpenAI response
    if (!response.data || response.data.length === 0) {
      console.error('Invalid response from OpenAI:', response);
      return createErrorResponse(
        'Failed to generate image',
        'GENERATION_FAILED',
        500,
        { openaiResponse: response }
      );
    }

    const imageUrl = response.data[0].url;
    
    if (!imageUrl || typeof imageUrl !== 'string') {
      console.error('Invalid image URL from OpenAI:', imageUrl);
      return createErrorResponse(
        'Invalid image URL received',
        'INVALID_IMAGE_URL',
        500,
        { imageUrl }
      );
    }

    console.log('Image generated successfully:', imageUrl);

    // Upload to IPFS
    console.log('Uploading to IPFS...');
    let ipfsResult;
    try {
      ipfsResult = await uploadToIPFS(imageUrl, body.prompt);
      console.log('IPFS upload successful:', ipfsResult);
    } catch (ipfsError) {
      console.error('IPFS upload failed:', ipfsError);
      return createErrorResponse(
        'Failed to upload to IPFS',
        'IPFS_UPLOAD_FAILED',
        500,
        ipfsError instanceof Error ? ipfsError.message : 'Unknown IPFS error'
      );
    }

    // Return success response
    const result: GenerateResponse = {
      success: true,
      previewURL: ipfsResult.previewURL,
      tokenURI: ipfsResult.tokenURI
    };

    return NextResponse.json(result);

  } catch (error) {
    console.error('Error in /api/generate:', error);
    
    // Handle specific OpenAI errors
    if (error instanceof Error) {
      if (error.message.includes('authentication') || error.message.includes('401')) {
        return createErrorResponse(
          'Authentication failed with image generation service',
          'AUTH_FAILED',
          401,
          error.message
        );
      }
      
      if (error.message.includes('rate limit') || error.message.includes('429')) {
        return createErrorResponse(
          'Rate limit exceeded. Please try again later',
          'RATE_LIMITED',
          429,
          error.message
        );
      }
      
      if (error.message.includes('timeout') || error.message.includes('408')) {
        return createErrorResponse(
          'Image generation timed out. Please try again',
          'TIMEOUT',
          408,
          error.message
        );
      }

      if (error.message.includes('content_policy_violation')) {
        return createErrorResponse(
          'Content policy violation. Please modify your prompt',
          'CONTENT_POLICY_VIOLATION',
          400,
          error.message
        );
      }
    }

    // Generic error response
    return createErrorResponse(
      'Internal server error during image generation',
      'INTERNAL_ERROR',
      500,
      error instanceof Error ? error.message : 'Unknown error'
    );
  }
}

// Handle unsupported methods
export async function GET() {
  return createErrorResponse(
    'Method not allowed. Use POST to generate images',
    'METHOD_NOT_ALLOWED',
    405
  );
}

