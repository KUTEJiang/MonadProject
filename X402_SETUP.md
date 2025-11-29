# x402 支付集成配置指南

## 概述

本项目已集成 thirdweb x402 协议，实现了基于 HTTP 402 状态码的链上支付功能。用户生成 AI 图片时需要支付 $0.05 USDC。

参考文档：https://portal.thirdweb.com/x402

## 功能特点

- ✅ 自动链上支付处理
- ✅ 使用 USDC 支付
- ✅ 支持 Arbitrum Sepolia 测试网
- ✅ 无需手动处理支付流程
- ✅ 透明的价格展示

## 配置步骤

### 1. 获取 Thirdweb API 密钥

访问：https://thirdweb.com/dashboard

1. 注册/登录 thirdweb 账号
2. 创建新项目
3. 获取以下密钥：
   - **Client ID** (用于前端)
   - **Secret Key** (用于后端)

### 2. 准备服务器钱包

需要一个以太坊钱包地址作为收款地址：

```bash
# 可以使用 MetaMask 创建新钱包
# 或使用 hardhat 生成的账户
```

### 3. 配置环境变量

编辑 `packages/nextjs/.env.local`：

```env
# OpenAI API Key
OPENAI_API_KEY=sk-your-key

# Pinata IPFS Keys  
PINATA_API_KEY=your-key
PINATA_SECRET_KEY=your-key

# Thirdweb x402 Configuration
NEXT_PUBLIC_THIRDWEB_CLIENT_ID=your_client_id_here
THIRDWEB_SECRET_KEY=your_secret_key_here
SERVER_WALLET_ADDRESS=0xYourWalletAddress
```

### 4. 获取测试币

在 Arbitrum Sepolia 测试网上：

1. 访问水龙头获取 ETH：https://faucet.quicknode.com/arbitrum/sepolia
2. 获取 USDC 测试币（用于支付）

## 实现细节

### 后端 (API Route)

```typescript
// packages/nextjs/app/api/generate/route.ts

import { settlePayment, facilitator } from "thirdweb/x402";

// 验证支付
const paymentResult = await settlePayment({
  resourceUrl: "https://api.example.com/generate",
  method: "POST",
  paymentData: request.headers.get("x-payment"),
  payTo: process.env.SERVER_WALLET_ADDRESS,
  network: arbitrumSepolia,
  price: "$0.05", // 每次生成收费
  facilitator: thirdwebX402Facilitator,
});

// 支付成功后继续处理
if (paymentResult.status === 200) {
  // 生成图片...
}
```

### 前端 (Hook)

```typescript
// packages/nextjs/hooks/usePromptMint.ts

import { wrapFetchWithPayment } from "thirdweb/x402";

// 创建支持支付的 fetch
const wallet = createWallet("io.metamask");
await wallet.connect({ client: thirdwebClient });
const fetchWithPay = wrapFetchWithPayment(fetch, thirdwebClient, wallet);

// 自动处理支付
const response = await fetchWithPay('/api/generate', {
  method: 'POST',
  body: JSON.stringify({ prompt }),
});
```

## 支付流程

1. **用户发起请求**：点击"Generate Image"
2. **前端包装请求**：使用 `wrapFetchWithPayment`
3. **后端验证支付**：使用 `settlePayment`
4. **返回 402 状态**：如果未支付
5. **前端自动支付**：调用钱包签名并支付
6. **重试请求**：支付后自动重试
7. **返回结果**：支付验证通过，返回生成的图片

## 支持的网络

当前配置：
- **Arbitrum Sepolia** (测试网)

可以修改为其他支持的 EVM 链：

```typescript
import { mainnet, polygon, arbitrum } from "thirdweb/chains";

// 使用主网
network: mainnet,
```

## 支持的代币

x402 支持以下代币：
- 支持 ERC-2612 permit 的 ERC20 代币
- USDC (所有链，使用 ERC-3009)

## 价格配置

修改价格：

```typescript
// 在 route.ts 中
price: "$0.10", // 改为 $0.10
price: "0.001 ETH", // 或使用 ETH
```

## 测试

### 本地测试

1. 启动服务：
```bash
yarn chain
yarn deploy  
yarn start
```

2. 连接钱包到 Arbitrum Sepolia
3. 确保有足够的 USDC
4. 尝试生成图片

### 检查支付

- 查看浏览器控制台日志
- 查看 MetaMask 交易历史
- 查看 Arbitrum Sepolia 区块浏览器

## 故障排除

### "Payment required" 错误
- 检查钱包是否连接
- 确保有足够的 USDC 余额
- 验证网络是否正确

### "Facilitator error"
- 检查 `THIRDWEB_SECRET_KEY` 是否正确
- 验证 `SERVER_WALLET_ADDRESS` 是否有效

### 支付卡住
- 检查网络连接
- 尝试刷新页面
- 检查 gas 费用是否足够

## 生产部署

### 主网部署注意事项

1. **切换到主网**：
```typescript
network: arbitrum, // 使用主网
```

2. **更新价格**：设置合理的生产价格

3. **安全考虑**：
   - 保护好 Secret Key
   - 使用专用的服务器钱包
   - 定期提取收款

4. **监控**：
   - 监控支付成功率
   - 跟踪收入
   - 设置告警

## 参考资源

- [x402 官方文档](https://portal.thirdweb.com/x402)
- [thirdweb Dashboard](https://thirdweb.com/dashboard)
- [Arbitrum Sepolia 浏览器](https://sepolia.arbiscan.io/)
- [USDC 合约地址](https://developers.circle.com/stablecoins/docs/usdc-on-test-networks)

## 常见问题

**Q: 可以免费测试吗？**
A: 可以，在测试网上使用测试币进行测试。

**Q: 支持哪些钱包？**
A: 支持 MetaMask、WalletConnect 等主流钱包。

**Q: 如何更改收费金额？**
A: 修改 `route.ts` 中的 `price` 参数。

**Q: 收款到哪里？**
A: 收款到 `SERVER_WALLET_ADDRESS` 指定的地址。

---

**配置完成后，重启开发服务器即可使用！** 🚀

