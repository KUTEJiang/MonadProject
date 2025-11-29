"use client";

import { useState } from "react";
import type { NextPage } from "next";
import { usePromptMint } from "~~/hooks/usePromptMint";
import { Address } from "@scaffold-ui/components";
import { useTargetNetwork } from "~~/hooks/scaffold-eth";
import { PricingCard } from "~~/components/PricingCard";
import Image from "next/image";

const Home: NextPage = () => {
  const [prompt, setPrompt] = useState("");
  const { targetNetwork } = useTargetNetwork();
  
  const {
    isGenerating,
    isMinting,
    generatedImage,
    tokenURI,
    txHash,
    error,
    progress,
    generateImage,
    mintNFT,
    clearError,
    isConnected,
    address,
  } = usePromptMint();

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    try {
      await generateImage(prompt);
    } catch (err) {
      console.error("Generation error:", err);
    }
  };

  const handleMint = async () => {
    if (!isConnected || !tokenURI) return;
    try {
      await mintNFT(prompt);
    } catch (err) {
      console.error("Minting error:", err);
    }
  };

  const canGenerate = prompt.trim().length > 0 && !isGenerating && !isMinting;
  const canMint = isConnected && tokenURI && generatedImage && !isMinting && !isGenerating;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 p-4">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-extrabold mb-4">
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
              AI Prompt Mint
            </span>
          </h1>
          <p className="text-xl text-gray-700 mb-6">
            Transform your imagination into NFTs with AI-powered image generation
          </p>
          
          {/* Wallet Status */}
          {isConnected && address && (
            <div className="inline-flex items-center gap-2 bg-green-100 px-4 py-2 rounded-full border border-green-300">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-green-800">Connected:</span>
              <Address address={address} chain={targetNetwork} />
            </div>
          )}
          
          {!isConnected && (
            <div className="inline-flex items-center gap-2 bg-yellow-100 px-4 py-2 rounded-full border border-yellow-300">
              <span className="text-sm font-medium text-yellow-800">
                Connect wallet to generate images and mint NFTs
              </span>
            </div>
          )}
        </div>

        {/* Pricing Info */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl shadow-lg p-6 mb-6 border-2 border-blue-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-2xl">💰</span>
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-800">Pay-per-Generate</h3>
                <p className="text-sm text-gray-600">Powered by x402 Protocol</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-blue-600">$0.05</p>
              <p className="text-sm text-gray-500">per image</p>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-blue-200">
            <p className="text-sm text-gray-600">
              ✨ Payment is automatically handled on-chain using USDC
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Supported on Arbitrum Sepolia testnet
            </p>
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 mb-6">
          {/* Image Display Area */}
          <div className="mb-8">
            <div className="relative w-full h-96 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center border-4 border-dashed border-gray-300 overflow-hidden">
              {generatedImage ? (
                <div className="relative w-full h-full">
                  <Image
                    src={generatedImage}
                    alt="Generated AI artwork"
                    fill
                    className="object-cover rounded-xl"
                    unoptimized
                  />
                  {tokenURI && !txHash && (
                    <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                      ✓ Ready to Mint
                    </div>
                  )}
                  {txHash && (
                    <div className="absolute top-4 right-4 bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                      ✓ Minted!
                    </div>
                  )}
                </div>
              ) : isGenerating ? (
                <div className="text-center">
                  <div className="relative w-24 h-24 mx-auto mb-4">
                    <div className="absolute inset-0 border-8 border-purple-200 rounded-full"></div>
                    <div className="absolute inset-0 border-8 border-purple-600 rounded-full border-t-transparent animate-spin"></div>
                  </div>
                  <p className="text-lg font-semibold text-gray-700 mb-2">
                    Creating your masterpiece...
                  </p>
                  <div className="w-64 h-2 bg-gray-200 rounded-full mx-auto overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-purple-600 to-pink-600 transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-gray-500 mt-2">{progress}%</p>
                </div>
              ) : (
                <div className="text-center text-gray-400">
                  <svg
                    className="w-24 h-24 mx-auto mb-4 opacity-50"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <p className="text-lg font-medium">Your AI artwork will appear here</p>
                  <p className="text-sm mt-2">Enter a prompt below to begin</p>
                </div>
              )}
            </div>
          </div>

          {/* Error Display */}
          {error && (
            <div className="mb-6 bg-red-50 border-2 border-red-300 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <svg
                  className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <div className="flex-1">
                  <p className="font-semibold text-red-800">Error</p>
                  <p className="text-red-700 text-sm">{error}</p>
                </div>
                <button
                  onClick={clearError}
                  className="text-red-600 hover:text-red-800 font-bold"
                >
                  ✕
                </button>
              </div>
            </div>
          )}

          {/* Success Message */}
          {txHash && (
            <div className="mb-6 bg-blue-50 border-2 border-blue-300 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <svg
                  className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <div className="flex-1">
                  <p className="font-semibold text-blue-800">NFT Minted Successfully! 🎉</p>
                  <p className="text-blue-700 text-sm">Transaction: {txHash.slice(0, 10)}...{txHash.slice(-8)}</p>
                </div>
              </div>
            </div>
          )}

          {/* Prompt Input */}
          <div className="mb-6">
            <label htmlFor="prompt" className="block text-lg font-bold text-gray-800 mb-3">
              Describe your vision
            </label>
            <textarea
              id="prompt"
              rows={4}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="A majestic dragon soaring through a starlit sky, digital art, vibrant colors, highly detailed..."
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-purple-300 focus:border-purple-500 transition-all text-gray-800 resize-none"
              disabled={isGenerating || isMinting}
            />
            <div className="flex justify-between items-center mt-2">
              <p className="text-sm text-gray-500">
                Be creative and detailed for best results
              </p>
              <p className="text-sm text-gray-400">{prompt.length}/1000</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              onClick={handleGenerate}
              disabled={!canGenerate}
              className={`flex-1 py-4 px-6 rounded-xl font-bold text-lg transition-all transform ${
                canGenerate
                  ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:scale-105 hover:shadow-xl"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              {isGenerating ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                  Generating...
                </span>
              ) : generatedImage ? (
                "Generate New Image"
              ) : (
                "🎨 Generate Image"
              )}
            </button>

            <button
              onClick={handleMint}
              disabled={!canMint}
              className={`flex-1 py-4 px-6 rounded-xl font-bold text-lg transition-all transform ${
                canMint
                  ? "bg-gradient-to-r from-green-600 to-blue-600 text-white hover:scale-105 hover:shadow-xl"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
              title={
                !isConnected
                  ? "Connect wallet to mint"
                  : !tokenURI
                  ? "Generate an image first"
                  : "Mint your artwork as NFT"
              }
            >
              {isMinting ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                  Minting...
                </span>
              ) : (
                "⚡ Mint NFT"
              )}
            </button>
          </div>
        </div>

        {/* How It Works */}
        <div className="bg-white rounded-3xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-purple-50 to-purple-100 border-2 border-purple-200">
              <div className="w-16 h-16 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold shadow-lg">
                1
              </div>
              <h3 className="font-bold text-xl mb-2 text-gray-800">Enter Prompt</h3>
              <p className="text-gray-600">
                Describe the image you want to create with AI
              </p>
            </div>

            <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-pink-50 to-pink-100 border-2 border-pink-200">
              <div className="w-16 h-16 bg-pink-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold shadow-lg">
                2
              </div>
              <h3 className="font-bold text-xl mb-2 text-gray-800">AI Generation</h3>
              <p className="text-gray-600">
                AI creates your image and uploads it to IPFS
              </p>
            </div>

            <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold shadow-lg">
                3
              </div>
              <h3 className="font-bold text-xl mb-2 text-gray-800">Mint NFT</h3>
              <p className="text-gray-600">
                Connect wallet and mint your unique NFT on-chain
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
