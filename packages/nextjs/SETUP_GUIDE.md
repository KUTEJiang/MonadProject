# 🎨 AI Prompt Mint - Complete Setup Guide

## Quick Start

This guide will help you set up the AI Prompt Mint application where users can:
1. Connect their wallet
2. Enter a text prompt
3. Generate an AI image (using DALL-E-3)
4. Upload to IPFS automatically
5. Mint as an NFT on blockchain

---

## 📋 Prerequisites

### Required API Keys

#### 1. OpenAI API Key
- **Purpose**: Generate AI images from text prompts
- **Get it from**: https://platform.openai.com/api-keys
- **Steps**:
  1. Create an OpenAI account
  2. Add payment method (DALL-E-3 requires credits)
  3. Generate API key
  4. Copy the key (starts with `sk-`)
- **Cost**: ~$0.04 per image generation

#### 2. Pinata API Keys
- **Purpose**: Upload images and metadata to IPFS
- **Get it from**: https://www.pinata.cloud/
- **Steps**:
  1. Create a free Pinata account
  2. Go to "API Keys" section
  3. Click "New Key"
  4. Enable "pinFileToIPFS" permission
  5. Create and copy both keys:
     - API Key
     - API Secret
- **Cost**: Free tier includes 1GB storage

---

## 🚀 Installation Steps

### Step 1: Install Dependencies

```bash
# From the project root directory (myfirst/)
yarn install
```

This will install all dependencies for both hardhat and nextjs packages.

### Step 2: Configure Environment Variables

Create environment file for the frontend:

```bash
cd packages/nextjs
```

Create a `.env.local` file (or `.env`):

```env
# OpenAI Configuration
OPENAI_API_KEY=sk-your-openai-api-key-here

# Pinata IPFS Configuration
PINATA_API_KEY=your-pinata-api-key-here
PINATA_SECRET_KEY=your-pinata-secret-key-here
```

**Important**: 
- Replace the placeholder values with your actual API keys
- Never commit this file to version control (it's in .gitignore)
- Restart the dev server after adding/changing keys

### Step 3: Deploy Smart Contract

#### Option A: Local Development (Recommended for testing)

Open 3 terminal windows:

**Terminal 1 - Start Local Blockchain:**
```bash
# From project root
yarn chain
```
This starts a local Hardhat network. Keep this running.

**Terminal 2 - Deploy Contract:**
```bash
# From project root
yarn deploy
```
This deploys the PromptMint contract to your local network.

**Terminal 3 - Start Frontend:**
```bash
# From project root
yarn start
```
This starts the Next.js frontend at http://localhost:3000

#### Option B: Deploy to Testnet

1. Configure network in `packages/hardhat/hardhat.config.ts`
2. Add your deployer private key to `packages/hardhat/.env`
3. Get testnet tokens from a faucet
4. Deploy:

```bash
cd packages/hardhat
npx hardhat run deploy/deploy_mint.ts --network <network-name>
```

---

## 🎯 How to Use the Application

### 1. Connect Your Wallet

- Click the "Connect Wallet" button in the header
- Approve the connection in MetaMask (or your wallet)
- Make sure you're on the correct network

### 2. Generate an AI Image

1. **Enter a Prompt**: Type a detailed description in the text area
   ```
   Example: "A majestic dragon soaring through a starlit sky, 
   digital art, vibrant colors, highly detailed, fantasy style"
   ```

2. **Click "Generate Image"**: 
   - The AI will create your image (10-30 seconds)
   - Image is automatically uploaded to IPFS
   - Progress bar shows the status

3. **View Your Image**: 
   - Generated image appears in the preview area
   - Status shows "Ready to Mint"

### 3. Mint Your NFT

1. **Click "Mint NFT"** button
2. **Confirm Transaction** in your wallet
3. **Wait for Confirmation** (a few seconds on local, longer on testnet)
4. **Success!** Your NFT is now on the blockchain

### 4. View Your NFT

- Transaction hash is displayed
- Click to view on block explorer
- NFT metadata is stored on IPFS permanently

---

## 🏗️ Project Structure

```
myfirst/
├── packages/
│   ├── hardhat/                    # Smart contracts
│   │   ├── contracts/
│   │   │   └── Mint.sol           # PromptMint NFT contract
│   │   ├── deploy/
│   │   │   └── deploy_mint.ts     # Deployment script
│   │   └── test/                  # Contract tests
│   │
│   └── nextjs/                    # Frontend application
│       ├── app/
│       │   ├── api/
│       │   │   └── generate/
│       │   │       └── route.ts   # AI generation API endpoint
│       │   ├── page.tsx           # Main UI page
│       │   └── layout.tsx         # App layout
│       ├── hooks/
│       │   ├── usePromptMint.ts   # Custom minting hook
│       │   └── scaffold-eth/      # Scaffold-ETH hooks
│       ├── components/            # Reusable UI components
│       └── types/
│           └── promptmint.ts      # TypeScript types
```

---

## 🔧 Technical Details

### Smart Contract (PromptMint)

**Key Features:**
- Prevents duplicate prompts (same prompt can't be minted twice)
- Uses keccak256 hash of prompts for uniqueness
- ERC721 standard with URI storage
- ReentrancyGuard for security

**Main Functions:**
```solidity
function mint(bytes32 promptHash, string memory tokenURI) external
function isPromptUsed(bytes32 promptHash) external view returns (bool)
function totalSupply() external view returns (uint256)
```

### Frontend Architecture

**Flow:**
1. User enters prompt → Frontend validation
2. Click Generate → Call `/api/generate`
3. API generates image with OpenAI DALL-E-3
4. API uploads image to IPFS via Pinata
5. API creates metadata JSON and uploads to IPFS
6. Return IPFS URLs to frontend
7. User clicks Mint → Calculate prompt hash
8. Call smart contract `mint()` function
9. Transaction confirmed → NFT minted!

### API Endpoint (`/api/generate`)

**Input:**
```json
{
  "prompt": "your image description"
}
```

**Output:**
```json
{
  "success": true,
  "previewURL": "https://ipfs.io/ipfs/Qm...",
  "tokenURI": "ipfs://Qm..."
}
```

### Custom Hook (`usePromptMint`)

Manages the entire flow:
- `generateImage(prompt)` - Generate and upload to IPFS
- `mintNFT(prompt)` - Mint the NFT on blockchain
- State management for loading, errors, progress

---

## 🐛 Troubleshooting

### "Image generation service is not configured"
**Solution**: 
- Check `OPENAI_API_KEY` in `.env.local`
- Restart dev server: `yarn start`
- Verify key starts with `sk-`

### "Failed to upload to IPFS"
**Solutions**:
- Verify Pinata API keys are correct
- Check Pinata dashboard for quota limits
- Ensure both API Key and Secret are set
- Try regenerating Pinata keys

### "Please connect your wallet first"
**Solutions**:
- Install MetaMask or another Web3 wallet
- Click "Connect Wallet" button
- Approve connection in wallet popup
- Refresh page if needed

### "Transaction Failed" or "User Rejected"
**Solutions**:
- Ensure you have enough ETH for gas
- Check if prompt was already used (duplicate check)
- Verify contract is deployed on current network
- Try increasing gas limit

### Images Not Loading
**Solutions**:
- IPFS gateways can be slow (wait 30-60 seconds)
- Try different IPFS gateway:
  - `https://ipfs.io/ipfs/`
  - `https://gateway.pinata.cloud/ipfs/`
- Check browser console for errors

### "Network Mismatch"
**Solutions**:
- Switch to correct network in wallet
- For local dev: use Localhost 8545
- Update `scaffold.config.ts` if needed

---

## 💰 Cost Breakdown

| Service | Cost | Notes |
|---------|------|-------|
| OpenAI DALL-E-3 | $0.04/image | Requires payment method |
| Pinata IPFS | Free | 1GB free tier |
| Gas Fees (Local) | Free | Using local Hardhat network |
| Gas Fees (Testnet) | Free | Using testnet faucet tokens |
| Gas Fees (Mainnet) | Varies | Real ETH required |

---

## 🔒 Security Best Practices

1. **Never commit `.env` files**
   - Already in `.gitignore`
   - Use `.env.example` for templates

2. **Protect API Keys**
   - Store in environment variables only
   - Rotate keys if exposed
   - Use different keys for dev/prod

3. **Smart Contract Security**
   - Contract uses ReentrancyGuard
   - Duplicate prevention built-in
   - Consider audit before mainnet

4. **Rate Limiting**
   - Add rate limiting for production
   - Prevent API abuse
   - Monitor usage

---

## 🚀 Deployment to Production

### Frontend (Vercel)

```bash
cd packages/nextjs
yarn vercel
```

Add environment variables in Vercel dashboard:
- `OPENAI_API_KEY`
- `PINATA_API_KEY`
- `PINATA_SECRET_KEY`

### Smart Contract (Mainnet)

1. **Audit Contract** - Get professional audit
2. **Test Thoroughly** - Test on testnet extensively
3. **Prepare Deployment**:
   ```bash
   cd packages/hardhat
   # Add mainnet config to hardhat.config.ts
   # Add deployer private key to .env
   npx hardhat run deploy/deploy_mint.ts --network mainnet
   ```
4. **Verify Contract** on Etherscan

---

## 📚 Additional Resources

- **Scaffold-ETH 2 Docs**: https://docs.scaffoldeth.io/
- **OpenAI API Docs**: https://platform.openai.com/docs
- **Pinata Docs**: https://docs.pinata.cloud/
- **Wagmi Docs**: https://wagmi.sh/
- **Viem Docs**: https://viem.sh/

---

## 🤝 Support

If you encounter issues:

1. Check this guide's troubleshooting section
2. Review error messages in browser console
3. Check terminal logs for backend errors
4. Verify all API keys are correct
5. Ensure all services are running

---

## 📝 License

MIT License - Feel free to use and modify for your projects!

---

## 🎉 Next Steps

After setup:
1. Try generating a few test images
2. Mint some test NFTs
3. Customize the UI to your liking
4. Add additional features (gallery, profile, etc.)
5. Deploy to testnet for public testing
6. Consider mainnet deployment

Happy minting! 🎨✨

