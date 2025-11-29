# AI Prompt Mint - Setup Guide

This is an AI-powered NFT minting application built with Scaffold-ETH 2. Users can generate images using AI prompts and mint them as NFTs on the blockchain.

## Features

- 🎨 **AI Image Generation**: Generate unique images using DALL-E-3
- 📦 **IPFS Storage**: Automatic upload to IPFS via Pinata
- 🔗 **NFT Minting**: Mint generated images as NFTs on blockchain
- 🔒 **Duplicate Prevention**: Prevents minting the same prompt twice
- 💼 **Wallet Integration**: Connect with MetaMask and other wallets

## Prerequisites

Before you begin, you need to obtain API keys for:

1. **OpenAI API Key** - For AI image generation
   - Visit: https://platform.openai.com/api-keys
   - Create an account and generate an API key
   - Note: This requires credits/payment on OpenAI

2. **Pinata API Keys** - For IPFS storage
   - Visit: https://www.pinata.cloud/
   - Sign up for a free account
   - Go to API Keys section and create new keys
   - You'll need both API Key and Secret API Key

## Setup Instructions

### 1. Install Dependencies

```bash
# From the root directory
yarn install
```

### 2. Configure Environment Variables

Create a `.env` file in `packages/nextjs/` directory:

```bash
cd packages/nextjs
cp .env.example .env
```

Edit the `.env` file and add your API keys:

```env
OPENAI_API_KEY=sk-your-openai-api-key-here
PINATA_API_KEY=your-pinata-api-key-here
PINATA_SECRET_KEY=your-pinata-secret-key-here
```

### 3. Deploy the Smart Contract

#### For Local Development:

```bash
# Terminal 1: Start local blockchain
yarn chain

# Terminal 2: Deploy contract
yarn deploy
```

#### For Testnet Deployment:

1. Configure your network in `packages/hardhat/hardhat.config.ts`
2. Add your private key to `.env` in hardhat package
3. Deploy:

```bash
yarn hardhat run scripts/deploy_mint.ts --network <your-network>
```

### 4. Start the Frontend

```bash
# From root directory
yarn start
```

The application will be available at `http://localhost:3000`

## How to Use

1. **Connect Wallet**: Click the connect button in the header to connect your Web3 wallet

2. **Enter Prompt**: Type a detailed description of the image you want to generate
   - Example: "A majestic dragon soaring through a starlit sky, digital art, vibrant colors, highly detailed"

3. **Generate Image**: Click "Generate Image" button
   - AI will create your image
   - Image will be automatically uploaded to IPFS
   - This may take 10-30 seconds

4. **Mint NFT**: Once image is generated, click "Mint NFT"
   - Confirm the transaction in your wallet
   - Wait for transaction confirmation
   - Your NFT is now minted!

## Smart Contract

The `PromptMint` contract includes:

- **mint(bytes32 promptHash, string tokenURI)**: Mint a new NFT
- **isPromptUsed(bytes32 promptHash)**: Check if a prompt was already used
- **totalSupply()**: Get total number of minted NFTs
- **getTokenIdByPromptHash(bytes32 promptHash)**: Get token ID for a prompt

### Contract Features:

- ✅ Prevents duplicate prompts from being minted
- ✅ Stores prompt hash to token ID mapping
- ✅ Uses ERC721URIStorage for metadata
- ✅ ReentrancyGuard for security
- ✅ Ownable for access control

## Architecture

```
User Input (Prompt)
    ↓
Frontend (Next.js)
    ↓
API Route (/api/generate)
    ↓
OpenAI DALL-E-3 (Generate Image)
    ↓
Pinata IPFS (Upload Image + Metadata)
    ↓
Frontend (Display Image)
    ↓
Smart Contract (Mint NFT)
    ↓
Blockchain (Store NFT)
```

## Tech Stack

- **Frontend**: Next.js 15, React 19, TailwindCSS
- **Smart Contracts**: Solidity, Hardhat, OpenZeppelin
- **Blockchain Interaction**: Wagmi, Viem, RainbowKit
- **AI**: OpenAI DALL-E-3
- **Storage**: IPFS via Pinata
- **Framework**: Scaffold-ETH 2

## Troubleshooting

### "Image generation service is not configured"
- Make sure `OPENAI_API_KEY` is set in `.env` file
- Restart the development server after adding the key

### "Failed to upload to IPFS"
- Verify your Pinata API keys are correct
- Check your Pinata account has available storage
- Ensure you're not hitting rate limits

### "Please connect your wallet first"
- Click the connect button in the header
- Make sure you have a Web3 wallet installed (MetaMask, etc.)
- Switch to the correct network

### Transaction Fails
- Ensure you have enough ETH for gas fees
- Check if the prompt was already used (duplicate prevention)
- Verify the contract is deployed on your current network

## Development

### Project Structure

```
packages/
├── hardhat/              # Smart contracts
│   ├── contracts/
│   │   └── Mint.sol     # PromptMint NFT contract
│   └── deploy/
│       └── deploy_mint.ts
│
└── nextjs/              # Frontend application
    ├── app/
    │   ├── api/
    │   │   └── generate/
    │   │       └── route.ts  # AI generation API
    │   └── page.tsx          # Main UI
    ├── hooks/
    │   └── usePromptMint.ts  # Custom hook
    └── components/           # UI components
```

### Adding Features

To add new features:

1. Update the smart contract in `packages/hardhat/contracts/Mint.sol`
2. Redeploy the contract
3. Update the frontend hook in `packages/nextjs/hooks/usePromptMint.ts`
4. Modify the UI in `packages/nextjs/app/page.tsx`

## Cost Considerations

- **OpenAI DALL-E-3**: ~$0.04 per image generation
- **Pinata IPFS**: Free tier includes 1GB storage
- **Gas Fees**: Varies by network (testnet is free with faucet tokens)

## Security Notes

- Never commit `.env` files to version control
- Keep your private keys secure
- Test thoroughly on testnet before mainnet deployment
- Consider rate limiting for production use

## Support

For issues or questions:
- Check the Scaffold-ETH 2 documentation
- Review OpenAI API documentation
- Visit Pinata support docs

## License

MIT License - See LICENSE file for details

