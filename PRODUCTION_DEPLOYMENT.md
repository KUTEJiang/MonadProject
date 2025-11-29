# 🚀 生产环境部署指南

## 概述

本指南将帮助你将 AI Prompt Mint 项目从开发环境部署到生产环境。

---

## 📋 部署前检查清单

### 1. 合约部署准备

- [ ] 完成合约审计（强烈推荐）
- [ ] 在测试网充分测试所有功能
- [ ] 准备部署钱包并充值 ETH（用于 gas 费）
- [ ] 确认目标网络（如 Ethereum Mainnet, Arbitrum, Polygon 等）
- [ ] 备份部署钱包私钥（安全存储）

### 2. API 密钥准备

- [ ] OpenAI API Key（生产环境专用）
- [ ] Pinata API Keys（生产环境专用）
- [ ] Thirdweb API Keys（生产环境专用）
- [ ] 准备收款钱包地址

### 3. 前端部署准备

- [ ] 选择部署平台（Vercel / Netlify / 自建服务器）
- [ ] 域名准备（可选）
- [ ] SSL 证书配置
- [ ] 环境变量配置

---

## 🔧 第一步：准备生产环境配置

### 1.1 创建生产环境变量文件

在 `packages/nextjs/` 创建 `.env.production`：

```bash
cd packages/nextjs
```

创建文件内容：

```env
# OpenAI API (生产环境)
OPENAI_API_KEY=sk-your-production-openai-key

# Pinata IPFS (生产环境)
PINATA_API_KEY=your-production-pinata-key
PINATA_SECRET_KEY=your-production-pinata-secret

# Thirdweb x402 (生产环境)
NEXT_PUBLIC_THIRDWEB_CLIENT_ID=your-production-client-id
THIRDWEB_SECRET_KEY=your-production-secret-key
SERVER_WALLET_ADDRESS=0xYourProductionWalletAddress

# 生产环境设置
NODE_ENV=production
NEXT_PUBLIC_ENABLE_TESTNETS=false
```

### 1.2 更新 Hardhat 配置

编辑 `packages/hardhat/hardhat.config.ts`，添加主网配置：

```typescript
import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
import "hardhat-deploy";
import * as dotenv from "dotenv";

dotenv.config();

const config: HardhatUserConfig = {
  solidity: {
    version: "0.8.20",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200,
      },
    },
  },
  networks: {
    // 本地开发网络
    hardhat: {
      chainId: 1337,
    },
    
    // Ethereum 主网
    mainnet: {
      url: process.env.MAINNET_RPC_URL || "https://eth-mainnet.g.alchemy.com/v2/YOUR-API-KEY",
      accounts: process.env.DEPLOYER_PRIVATE_KEY ? [process.env.DEPLOYER_PRIVATE_KEY] : [],
      chainId: 1,
    },
    
    // Arbitrum 主网
    arbitrum: {
      url: process.env.ARBITRUM_RPC_URL || "https://arb1.arbitrum.io/rpc",
      accounts: process.env.DEPLOYER_PRIVATE_KEY ? [process.env.DEPLOYER_PRIVATE_KEY] : [],
      chainId: 42161,
    },
    
    // Polygon 主网
    polygon: {
      url: process.env.POLYGON_RPC_URL || "https://polygon-rpc.com",
      accounts: process.env.DEPLOYER_PRIVATE_KEY ? [process.env.DEPLOYER_PRIVATE_KEY] : [],
      chainId: 137,
    },
    
    // Base 主网
    base: {
      url: process.env.BASE_RPC_URL || "https://mainnet.base.org",
      accounts: process.env.DEPLOYER_PRIVATE_KEY ? [process.env.DEPLOYER_PRIVATE_KEY] : [],
      chainId: 8453,
    },
  },
  etherscan: {
    apiKey: {
      mainnet: process.env.ETHERSCAN_API_KEY || "",
      arbitrumOne: process.env.ARBISCAN_API_KEY || "",
      polygon: process.env.POLYGONSCAN_API_KEY || "",
      base: process.env.BASESCAN_API_KEY || "",
    },
  },
};

export default config;
```

### 1.3 创建 Hardhat 环境变量

在 `packages/hardhat/` 创建 `.env`：

```env
# 部署钱包私钥（⚠️ 绝对不要提交到 Git！）
DEPLOYER_PRIVATE_KEY=your_private_key_here

# RPC URLs (推荐使用 Alchemy 或 Infura)
MAINNET_RPC_URL=https://eth-mainnet.g.alchemy.com/v2/YOUR-API-KEY
ARBITRUM_RPC_URL=https://arb-mainnet.g.alchemy.com/v2/YOUR-API-KEY
POLYGON_RPC_URL=https://polygon-mainnet.g.alchemy.com/v2/YOUR-API-KEY
BASE_RPC_URL=https://base-mainnet.g.alchemy.com/v2/YOUR-API-KEY

# 区块浏览器 API Keys（用于合约验证）
ETHERSCAN_API_KEY=your_etherscan_api_key
ARBISCAN_API_KEY=your_arbiscan_api_key
POLYGONSCAN_API_KEY=your_polygonscan_api_key
BASESCAN_API_KEY=your_basescan_api_key
```

---

## 🎯 第二步：部署智能合约到主网

### 2.1 准备部署脚本

确保你的部署脚本 `packages/hardhat/deploy/deploy_mint.ts` 已经正确配置。

### 2.2 部署合约

**选择你的目标网络：**

#### Ethereum 主网
```bash
cd packages/hardhat
yarn hardhat deploy --network mainnet
```

#### Arbitrum 主网（推荐 - Gas 费低）
```bash
yarn hardhat deploy --network arbitrum
```

#### Polygon 主网（推荐 - Gas 费低）
```bash
yarn hardhat deploy --network polygon
```

#### Base 主网
```bash
yarn hardhat deploy --network base
```

### 2.3 验证合约

部署后，在区块浏览器上验证合约：

```bash
# Ethereum
yarn hardhat verify --network mainnet <合约地址>

# Arbitrum
yarn hardhat verify --network arbitrum <合约地址>

# Polygon
yarn hardhat verify --network polygon <合约地址>

# Base
yarn hardhat verify --network base <合约地址>
```

### 2.4 记录合约地址

部署成功后，记录合约地址并更新 `packages/nextjs/contracts/deployedContracts.ts`

---

## 🌐 第三步：部署前端到 Vercel

### 3.1 构建前端

```bash
cd packages/nextjs
yarn build
```

检查构建是否成功，没有错误。

### 3.2 部署到 Vercel

#### 方法 1：使用 Vercel CLI

```bash
# 安装 Vercel CLI
npm i -g vercel

# 登录 Vercel
vercel login

# 部署
cd packages/nextjs
vercel

# 生产部署
vercel --prod
```

#### 方法 2：通过 GitHub 集成（推荐）

1. **推送代码到 GitHub**
```bash
git add .
git commit -m "feat: production ready"
git push origin main
```

2. **连接 Vercel**
   - 访问 https://vercel.com/new
   - 导入你的 GitHub 仓库
   - 选择 `packages/nextjs` 作为根目录

3. **配置环境变量**

在 Vercel Dashboard 中添加：

```
OPENAI_API_KEY=sk-your-production-key
PINATA_API_KEY=your-production-key
PINATA_SECRET_KEY=your-production-secret
NEXT_PUBLIC_THIRDWEB_CLIENT_ID=your-client-id
THIRDWEB_SECRET_KEY=your-secret-key
SERVER_WALLET_ADDRESS=0xYourAddress
NODE_ENV=production
```

4. **部署**
   - 点击 "Deploy"
   - 等待构建完成
   - 获取生产 URL

### 3.3 配置自定义域名（可选）

在 Vercel Dashboard 中：
1. 进入项目设置
2. 点击 "Domains"
3. 添加你的域名
4. 按照指示配置 DNS

---

## 📦 第四步：部署到其他平台（备选方案）

### 选项 A：Netlify

```bash
# 安装 Netlify CLI
npm i -g netlify-cli

# 登录
netlify login

# 部署
cd packages/nextjs
netlify deploy --prod
```

### 选项 B：自建服务器

```bash
# 构建
cd packages/nextjs
yarn build

# 启动生产服务器
yarn start
# 或使用 PM2
pm2 start yarn --name "prompt-mint" -- start
```

使用 Nginx 反向代理：

```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## 🔒 第五步：安全加固

### 5.1 环境变量安全

- ✅ 永远不要提交 `.env` 文件到 Git
- ✅ 使用不同的 API 密钥用于开发和生产
- ✅ 定期轮换 API 密钥
- ✅ 限制 API 密钥权限

### 5.2 合约安全

- ✅ 完成专业审计（强烈推荐）
- ✅ 设置合理的 Gas Limit
- ✅ 实现暂停功能（如需要）
- ✅ 多签钱包管理重要操作

### 5.3 前端安全

- ✅ 启用 HTTPS
- ✅ 设置 CSP (Content Security Policy)
- ✅ 实现速率限制
- ✅ 添加 CORS 配置

---

## 📊 第六步：监控和维护

### 6.1 设置监控

**前端监控：**
- Vercel Analytics（内置）
- Google Analytics
- Sentry（错误追踪）

**合约监控：**
- Etherscan API
- The Graph（事件监听）
- Tenderly（交易监控）

### 6.2 日志管理

在 `next.config.ts` 中配置生产日志：

```typescript
const nextConfig = {
  // 生产环境配置
  reactStrictMode: true,
  productionBrowserSourceMaps: false, // 禁用 source maps
  
  // 图片优化
  images: {
    domains: ['ipfs.io', 'gateway.pinata.cloud'],
  },
  
  // 环境变量
  env: {
    NEXT_PUBLIC_APP_ENV: 'production',
  },
};

export default nextConfig;
```

### 6.3 定期维护任务

- [ ] 监控 API 使用量和成本
- [ ] 检查 IPFS 存储使用情况
- [ ] 更新依赖包（安全补丁）
- [ ] 备份重要数据
- [ ] 审查错误日志
- [ ] 监控合约 Gas 费用

---

## 💰 第七步：成本优化

### 7.1 API 成本

**OpenAI DALL-E-3:**
- 成本：~$0.04/图片
- 优化：考虑批量处理、缓存重复请求

**Pinata IPFS:**
- 免费：1GB
- 付费计划：按需选择

**Gas 费用:**
- 选择低 Gas 费网络（Arbitrum, Polygon, Base）
- 批量操作优化
- Gas 价格监控

### 7.2 x402 支付价格设置

根据成本设置合理的收费：

```typescript
// 在 route.ts 中
price: "$0.10", // 设置为 $0.10（覆盖成本 + 利润）
```

建议定价：
- 开发/测试：$0.05
- 生产环境：$0.10 - $0.20
- VIP 用户：打折优惠

---

## 🧪 第八步：生产前测试

### 8.1 功能测试清单

- [ ] 钱包连接正常
- [ ] AI 图片生成成功
- [ ] IPFS 上传正常
- [ ] x402 支付流程完整
- [ ] NFT 铸造成功
- [ ] 交易历史可查看
- [ ] 错误处理正确
- [ ] 移动端适配良好

### 8.2 性能测试

```bash
# Lighthouse 性能测试
npx lighthouse https://your-domain.com --view

# 负载测试
npm install -g artillery
artillery quick --count 10 -n 20 https://your-domain.com
```

### 8.3 安全测试

- [ ] XSS 防护
- [ ] CSRF 防护
- [ ] SQL 注入防护（如有数据库）
- [ ] API 速率限制
- [ ] 合约重入攻击测试

---

## 📝 第九步：文档和支持

### 9.1 用户文档

创建用户指南：
- 如何连接钱包
- 如何生成图片
- 如何支付
- 如何铸造 NFT
- 常见问题 FAQ

### 9.2 开发者文档

- API 文档
- 合约接口文档
- 部署指南
- 贡献指南

---

## 🚨 紧急回滚计划

### 如果生产环境出现问题：

1. **前端回滚**
```bash
# Vercel
vercel rollback
```

2. **合约暂停**（如果实现了暂停功能）
```bash
# 调用合约的 pause() 函数
```

3. **API 降级**
- 临时禁用某些功能
- 返回维护页面

---

## ✅ 部署完成后检查

- [ ] 访问生产 URL 正常
- [ ] 所有功能测试通过
- [ ] SSL 证书有效
- [ ] 域名解析正确
- [ ] 环境变量已设置
- [ ] 监控已启用
- [ ] 备份已完成
- [ ] 团队已通知

---

## 📞 获取帮助

如遇问题：

1. **合约问题**
   - Ethereum Stack Exchange
   - OpenZeppelin Forum

2. **前端问题**
   - Vercel Support
   - Next.js Discord

3. **x402 问题**
   - thirdweb Discord
   - GitHub Issues

---

## 🎉 部署检查表总结

### 最小可行部署（MVP）

- [ ] 合约部署到主网
- [ ] 合约地址已验证
- [ ] 前端部署到 Vercel
- [ ] 环境变量已配置
- [ ] 基本功能测试通过

### 完整生产部署

- [ ] 完成安全审计
- [ ] 配置自定义域名
- [ ] 设置监控和日志
- [ ] 编写用户文档
- [ ] 配置速率限制
- [ ] 设置备份策略
- [ ] 准备客服支持

---

**祝你部署顺利！** 🚀

如有任何问题，随时查阅本指南或寻求社区帮助。

