# 🚀 Monad Testnet 部署指南

本指南将帮助你将 AI Prompt Mint 项目部署到 Monad Testnet。

---

## 📋 Monad Testnet 网络信息

- **网络名称**: Monad Testnet
- **Chain ID**: 10143
- **RPC URL**: https://testnet-rpc.monad.xyz/
- **区块浏览器**: https://testnet.monadexplorer.com/
- **原生代币**: MON
- **水龙头**: 需要通过官方渠道获取测试 MON

---

## 🔧 第一步：配置部署钱包

### 1.1 准备私钥

在 `packages/hardhat/` 目录创建或编辑 `.env` 文件：

```bash
cd packages/hardhat
```

添加以下内容：

```env
# 部署钱包私钥（不要使用主网钱包！）
__RUNTIME_DEPLOYER_PRIVATE_KEY=0xYourPrivateKeyHere

# Alchemy API Key（可选，Monad 不需要）
ALCHEMY_API_KEY=your_alchemy_key
```

**⚠️ 安全提示：**
- 不要使用包含真实资金的钱包私钥
- 确保 `.env` 文件在 `.gitignore` 中
- 使用专门的测试钱包

### 1.2 获取测试 MON 代币

你需要测试 MON 来支付 Gas 费用：

1. 确保你的钱包地址已准备好
2. 访问 Monad 官方社区或 Discord 获取测试代币
3. 或通过官方水龙头领取（如果可用）

---

## 🎯 第二步：配置网络（已完成）

我已经为你配置好了 Monad Testnet：

✅ **Hardhat 配置** (`packages/hardhat/hardhat.config.ts`)
```typescript
monadTestnet: {
  url: "https://testnet-rpc.monad.xyz/",
  accounts: [deployerPrivateKey],
  chainId: 10143,
}
```

✅ **前端配置** (`packages/nextjs/scaffold.config.ts`)
```typescript
targetNetworks: [monadTestnet],
```

✅ **链定义** (`packages/nextjs/utils/monadTestnet.ts`)
- 已创建 Monad Testnet 的链配置

---

## 📦 第三步：部署智能合约

### 3.1 编译合约

```bash
cd packages/hardhat
yarn compile
```

### 3.2 部署到 Monad Testnet

```bash
yarn hardhat deploy --network monadTestnet
```

**部署过程：**
1. Hardhat 会读取你的部署脚本 `deploy/deploy_mint.ts`
2. 使用你的私钥签名交易
3. 部署 `PromptMint` 合约到 Monad Testnet
4. 自动生成 TypeScript ABI

### 3.3 验证部署结果

部署成功后，你会看到类似输出：

```
deploying "PromptMint" (tx: 0x...)
PromptMint deployed at 0x... with 2,500,000 gas
👋 PromptMint deployed!
```

**记录合约地址！** 你需要这个地址来与合约交互。

### 3.4 查看部署的合约

访问 Monad 区块浏览器：
```
https://testnet.monadexplorer.com/address/<你的合约地址>
```

---

## 🌐 第四步：启动前端

### 4.1 配置前端环境变量

在 `packages/nextjs/` 创建 `.env.local`：

```env
# OpenAI API Key
OPENAI_API_KEY=sk-your-openai-key

# Pinata IPFS
PINATA_API_KEY=your-pinata-key
PINATA_SECRET_KEY=your-pinata-secret

# Thirdweb x402 (用于支付)
NEXT_PUBLIC_THIRDWEB_CLIENT_ID=your-client-id
THIRDWEB_SECRET_KEY=your-secret-key
SERVER_WALLET_ADDRESS=0xYourWalletAddress

# Monad Testnet 特定配置（可选）
NEXT_PUBLIC_ENABLE_TESTNETS=true
```

### 4.2 启动开发服务器

```bash
# 在项目根目录
cd ../..
yarn start
```

前端将自动连接到 Monad Testnet！

### 4.3 连接钱包

1. 访问 http://localhost:3000
2. 点击 "Connect Wallet"
3. 选择你的钱包（MetaMask、WalletConnect 等）
4. **添加 Monad Testnet 到钱包**：
   - 网络名称: Monad Testnet
   - RPC URL: https://testnet-rpc.monad.xyz/
   - Chain ID: 10143
   - 货币符号: MON
   - 区块浏览器: https://testnet.monadexplorer.com

---

## 🧪 第五步：测试功能

### 5.1 测试清单

- [ ] 钱包连接成功
- [ ] 显示 MON 余额
- [ ] 输入提示词
- [ ] 点击 "Generate Image"
- [ ] 支付功能正常（x402）
- [ ] AI 生成图片
- [ ] IPFS 上传成功
- [ ] NFT 铸造成功
- [ ] 在区块浏览器查看交易

### 5.2 调试模式

访问 Debug Contracts 页面：
```
http://localhost:3000/debug
```

在这个页面你可以：
- 查看合约的所有函数
- 直接调用 `mint` 函数
- 查看 `isPromptUsed` 状态
- 测试其他合约功能

---

## 🚀 第六步：部署前端到生产环境

### 方法 1：Vercel（推荐）

```bash
# 安装 Vercel CLI
yarn vercel:login

# 部署
yarn vercel

# 生产部署
yarn vercel --prod
```

在 Vercel Dashboard 中设置环境变量：
- `OPENAI_API_KEY`
- `PINATA_API_KEY`
- `PINATA_SECRET_KEY`
- `NEXT_PUBLIC_THIRDWEB_CLIENT_ID`
- `THIRDWEB_SECRET_KEY`
- `SERVER_WALLET_ADDRESS`

### 方法 2：IPFS（去中心化部署）

```bash
yarn ipfs
```

这将构建并上传到 IPFS，获得一个去中心化的访问链接。

---

## 🔍 常见问题

### Q1: 部署失败，提示 Gas 不足

**A**: 确保你的钱包有足够的测试 MON：
```bash
# 查看钱包余额
yarn hardhat run scripts/checkBalance.js --network monadTestnet
```

### Q2: 前端连接不上 Monad Testnet

**A**: 检查以下几点：
1. `scaffold.config.ts` 中 `targetNetworks` 设置为 `[monadTestnet]`
2. 清除浏览器缓存并重启开发服务器
3. 确保钱包已切换到 Monad Testnet

### Q3: x402 支付在 Monad 上能用吗？

**A**: x402 目前主要支持：
- Arbitrum Sepolia
- Polygon Mumbai
- 其他主流测试网

在 Monad Testnet 上，你可能需要：
1. **临时禁用 x402 支付**（免费模式）
2. 或等待 thirdweb 添加 Monad 支持

**禁用 x402 的快速方法：**

编辑 `packages/nextjs/app/api/generate/route.ts`，注释掉支付验证部分：

```typescript
// 临时禁用 x402（Monad 暂不支持）
// const paymentResult = await settlePayment({ ... });
// if (paymentResult.status !== 200) { ... }

console.log("⚠️ Running in free mode on Monad Testnet");
```

### Q4: 合约验证失败

**A**: Monad 的区块浏览器可能暂不支持合约验证。这不影响合约功能，只是无法在浏览器上查看源代码。

### Q5: 如何重新部署合约？

**A**: 删除部署缓存并重新部署：

```bash
cd packages/hardhat
rm -rf deployments/monadTestnet
yarn hardhat deploy --network monadTestnet
```

---

## 📊 Monad Testnet 特点

### 优势
- ✅ **高性能**: Monad 是高性能的 EVM 兼容链
- ✅ **EVM 兼容**: 你的 Solidity 合约无需修改
- ✅ **低 Gas 费**: 测试网交易几乎免费
- ✅ **快速确认**: 区块时间短，交易确认快

### 注意事项
- ⚠️ 这是测试网，可能会重置
- ⚠️ 测试代币无实际价值
- ⚠️ 某些工具可能暂不支持（如 x402）

---

## 🎯 快速部署命令总结

```bash
# 1. 配置私钥
echo '__RUNTIME_DEPLOYER_PRIVATE_KEY=0xYourKey' > packages/hardhat/.env

# 2. 编译合约
cd packages/hardhat
yarn compile

# 3. 部署到 Monad Testnet
yarn hardhat deploy --network monadTestnet

# 4. 配置前端环境变量
cd ../nextjs
# 创建 .env.local 并添加 API 密钥

# 5. 启动前端
cd ../..
yarn start

# 6. 部署到生产环境（可选）
yarn vercel --prod
```

---

## 🔗 有用的链接

- **Monad 官网**: https://www.monad.xyz/
- **Monad 文档**: 查看官方文档获取最新信息
- **Monad Discord**: 加入社区获取支持
- **区块浏览器**: https://testnet.monadexplorer.com/
- **测试网水龙头**: 通过官方渠道获取

---

## 🎉 部署完成！

恭喜！你已成功将项目部署到 Monad Testnet。

**下一步：**
1. 测试所有功能
2. 收集用户反馈
3. 优化性能
4. 准备主网部署（当 Monad 主网上线时）

有问题随时查看本指南或在社区寻求帮助！

