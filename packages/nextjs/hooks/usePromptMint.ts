import { useState, useCallback, useEffect } from 'react';
import { keccak256, toBytes } from 'viem';
import { useScaffoldWriteContract } from './scaffold-eth';
import { useAccount } from 'wagmi';
import { createThirdwebClient } from "thirdweb";
import { wrapFetchWithPayment } from "thirdweb/x402";
import { createWallet, injectedProvider } from "thirdweb/wallets";

// Initialize thirdweb client
const thirdwebClient = createThirdwebClient({ 
  clientId: process.env.NEXT_PUBLIC_THIRDWEB_CLIENT_ID || "" 
});

export interface GenerateRequest {
  prompt: string;
}

export interface GenerateResponse {
  success: boolean;
  previewURL?: string;
  tokenURI?: string;
  error?: string;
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

export function usePromptMint() {
  const { address, isConnected } = useAccount();
  const { writeContractAsync } = useScaffoldWriteContract({ contractName: "PromptMint" });

  const [state, setState] = useState<MintState>({
    isGenerating: false,
    isMinting: false,
    generatedImage: null,
    tokenURI: null,
    txHash: null,
    error: null,
    progress: 0,
  });

  // 调试：打印连接状态
  useEffect(() => {
    console.log('🔍 Wallet Status:', { isConnected, address });
  }, [isConnected, address]);

  // Generate image with AI and upload to IPFS
  const generateImage = useCallback(async (prompt: string) => {
    if (!prompt.trim()) {
      setState(prev => ({ ...prev, error: 'Please enter a prompt' }));
      return;
    }

    // 注意：这里不检查 wagmi 的 isConnected，因为我们使用 thirdweb wallet
    // thirdweb 会在调用时自动处理钱包连接
    console.log('🔍 Starting generation process...');

    setState(prev => ({
      ...prev,
      isGenerating: true,
      error: null,
      progress: 10,
      generatedImage: null,
      tokenURI: null,
    }));

    try {
      // Simulate progress
      const progressInterval = setInterval(() => {
        setState(prev => ({
          ...prev,
          progress: Math.min(prev.progress + 10, 80),
        }));
      }, 500);

      // 创建 thirdweb wallet 用于 x402 支付
      console.log('🔍 Creating thirdweb wallet for x402 payment...');
      
      const wallet = createWallet("io.metamask");
      
      try {
        // 连接钱包（会自动弹出 MetaMask 连接请求）
        await wallet.connect({ client: thirdwebClient });
        console.log('✅ Thirdweb wallet connected for x402');
      } catch (walletError) {
        console.error('❌ Wallet connection error:', walletError);
        clearInterval(progressInterval);
        throw new Error('Please connect MetaMask to pay for image generation ($0.05 USDC)');
      }

      // Wrap fetch with payment capability
      const fetchWithPay = wrapFetchWithPayment(fetch, thirdwebClient, wallet);

      const requestBody: GenerateRequest = { prompt: prompt.trim() };
      
      // Use payment-enabled fetch
      const response = await fetchWithPay('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      clearInterval(progressInterval);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `HTTP ${response.status}: ${response.statusText}`);
      }

      const data: GenerateResponse = await response.json();
      
      if (!data.success || !data.previewURL || !data.tokenURI) {
        throw new Error(data.error || 'Failed to generate image');
      }

      setState(prev => ({
        ...prev,
        isGenerating: false,
        generatedImage: data.previewURL!,
        tokenURI: data.tokenURI!,
        progress: 100,
      }));

      return {
        imageUrl: data.previewURL,
        tokenURI: data.tokenURI,
      };

    } catch (error) {
      console.error('Image generation failed:', error);
      setState(prev => ({
        ...prev,
        isGenerating: false,
        error: error instanceof Error ? error.message : 'Failed to generate image',
        progress: 0,
      }));
      throw error;
    }
  }, []);

  // Mint NFT with the generated image
  const mintNFT = useCallback(async (prompt: string) => {
    if (!isConnected) {
      setState(prev => ({ ...prev, error: 'Please connect your wallet first' }));
      return;
    }

    if (!state.tokenURI || !prompt.trim()) {
      setState(prev => ({ ...prev, error: 'Missing required data for minting' }));
      return;
    }

    setState(prev => ({
      ...prev,
      isMinting: true,
      error: null,
      txHash: null,
    }));

    try {
      // Calculate prompt hash
      const promptHash = keccak256(toBytes(prompt.trim()));
      console.log('Calculated prompt hash:', promptHash);

      // Call the smart contract mint function
      const tx = await writeContractAsync({
        functionName: 'mint',
        args: [promptHash, state.tokenURI],
      });

      console.log('Transaction submitted:', tx);

      setState(prev => ({
        ...prev,
        isMinting: false,
        txHash: tx,
      }));

      return tx;

    } catch (error) {
      console.error('Minting failed:', error);
      setState(prev => ({
        ...prev,
        isMinting: false,
        error: error instanceof Error ? error.message : 'Failed to mint NFT',
      }));
      throw error;
    }
  }, [isConnected, state.tokenURI, writeContractAsync]);

  // Clear error
  const clearError = useCallback(() => {
    setState(prev => ({ ...prev, error: null }));
  }, []);

  // Reset state
  const reset = useCallback(() => {
    setState({
      isGenerating: false,
      isMinting: false,
      generatedImage: null,
      tokenURI: null,
      txHash: null,
      error: null,
      progress: 0,
    });
  }, []);

  return {
    ...state,
    generateImage,
    mintNFT,
    clearError,
    reset,
    isConnected,
    address,
  };
}

