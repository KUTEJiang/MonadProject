// Types for AI Prompt Mint application

export interface GenerateRequest {
  prompt: string;
}

export interface GenerateResponse {
  success: boolean;
  previewURL?: string;
  tokenURI?: string;
  error?: string;
}

export interface APIError {
  error: string;
  code: string;
  details?: unknown;
  timestamp: string;
}

export interface NFTMetadata {
  name: string;
  description: string;
  image: string;
  attributes: Array<{
    trait_type: string;
    value: string;
  }>;
  prompt: string;
  created_at: string;
  generated_by: string;
}

export interface IPFSUploadResult {
  cid: string;
  tokenURI: string;
  previewURL: string;
}

export interface MintState {
  isGenerating: boolean;
  isMinting: boolean;
  generatedImage: string | null;
  tokenURI: string | null;
  txHash: string | null;
  error: string | null;
  progress: number;
}

