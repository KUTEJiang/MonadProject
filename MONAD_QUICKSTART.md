# ⚡ Monad Testnet 快速部署

## 🎯 一键部署流程

### 步骤 1️⃣: 配置私钥

```bash
cd packages/hardhat
```

创建 `.env` 文件：
```env
__RUNTIME_DEPLOYER_PRIVATE_KEY=0xYourPrivateKeyHere
```

### 步骤 2️⃣: 获取测试 MON

需要从 Monad 官方渠道获取测试代币用于 Gas 费。

### 步骤 3️⃣: 部署合约

```bash
# 编译
yarn compile

# 部署到 Monad Testnet
yarn hardhat deploy --network monadTestnet
```

### 步骤 4️⃣: 配置前端

```bash
cd ../nextjs
```

创建 `.env.local`：
```env
OPENAI_API_KEY=sk-your-key
PINATA_API_KEY=your-key
PINATA_SECRET_KEY=your-secret
NEXT_PUBLIC_THIRDWEB_CLIENT_ID=your-client-id
THIRDWEB_SECRET_KEY=your-secret
SERVER_WALLET_ADDRESS=0xYourAddress
```

### 步骤 5️⃣: 启动应用

```bash
cd ../..
yarn start
```

访问：http://localhost:3000

---

## 🌐 Monad Testnet 网络信息

添加到 MetaMask：

- **网络名称**: Monad Testnet
- **RPC URL**: `https://testnet-rpc.monad.xyz/`
- **Chain ID**: `10143`
- **货币符号**: `MON`
- **区块浏览器**: `https://testnet.monadexplorer.com`

---

## 📋 配置已完成项目

✅ Hardhat 网络配置已添加  
✅ 前端已设置为 Monad Testnet  
✅ 链定义文件已创建  
✅ Burner wallet 已禁用（使用真实钱包）

---

## ⚠️ 重要提示

**关于 x402 支付：**

Monad Testnet 目前可能不被 thirdweb x402 支持。建议：

**选项 A：免费模式（推荐测试）**

临时禁用支付，编辑 `packages/nextjs/app/api/generate/route.ts`:

```typescript
// 注释掉这部分
// const paymentResult = await settlePayment({ ... });
// if (paymentResult.status !== 200) { ... }

console.log("⚠️ Running in free mode on Monad Testnet");
```

**选项 B：使用支持的测试网**

如果需要测试 x402 支付功能，可以先在这些网络测试：
- Arbitrum Sepolia
- Polygon Mumbai  
- Base Sepolia

---

## 🔗 查看部署结果

部署成功后：

1. **查看合约**：
   ```
   https://testnet.monadexplorer.com/address/<合约地址>
   ```

2. **Debug 页面**：
   ```
   http://localhost:3000/debug
   ```

---

需要详细文档？查看 `MONAD_DEPLOYMENT.md`

