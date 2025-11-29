# 🚀 快速开始 - AI Prompt Mint

## ⚡ 5 分钟快速启动

### 1️⃣ 获取 API 密钥（5分钟）

**OpenAI** (https://platform.openai.com/api-keys)
```
1. 注册账号
2. 添加支付方式
3. 创建 API 密钥
4. 复制密钥（sk-...）
```

**Pinata** (https://www.pinata.cloud/)
```
1. 注册免费账号
2. 进入 API Keys
3. 创建新密钥
4. 复制 API Key 和 Secret
```

### 2️⃣ 配置环境（1分钟）

```bash
cd packages/nextjs
```

创建 `.env.local` 文件：
```env
OPENAI_API_KEY=sk-你的密钥
PINATA_API_KEY=你的密钥
PINATA_SECRET_KEY=你的密钥
```

### 3️⃣ 启动应用（2分钟）

**打开 3 个终端：**

```bash
# 终端 1
yarn chain

# 终端 2
yarn deploy

# 终端 3
yarn start
```

### 4️⃣ 开始使用

访问：http://localhost:3000

1. 连接钱包
2. 输入提示词
3. 生成图片
4. 铸造 NFT

---

## 📝 测试提示词

```
A majestic dragon flying over mountains at sunset, digital art

A cute robot reading a book in a library, cartoon style

A futuristic city with flying cars, cyberpunk aesthetic

A peaceful zen garden with cherry blossoms, watercolor painting
```

---

## 🎯 核心命令

```bash
# 安装依赖
yarn install

# 启动本地链
yarn chain

# 部署合约
yarn deploy

# 启动前端
yarn start

# 编译合约
yarn compile

# 运行测试
yarn test
```

---

## 📂 重要文件

```
packages/nextjs/
├── .env.local              ← 在这里添加 API 密钥
├── app/page.tsx            ← 主页面
├── app/api/generate/       ← AI 生成 API
└── hooks/usePromptMint.ts  ← 核心逻辑

packages/hardhat/
├── contracts/Mint.sol      ← 智能合约
└── deploy/deploy_mint.ts   ← 部署脚本
```

---

## ⚠️ 常见问题

**Q: 图片生成失败？**
A: 检查 OPENAI_API_KEY 是否正确，重启服务

**Q: IPFS 上传失败？**
A: 检查 Pinata 密钥，确保有网络连接

**Q: 铸造失败？**
A: 确保钱包已连接，有足够 ETH，提示词未被使用

**Q: 页面打不开？**
A: 确保 3 个终端都在运行，检查端口 3000 是否被占用

---

## 🔗 有用链接

- **完整设置指南**: `SETUP_GUIDE.md`
- **中文说明**: `中文使用说明.md`
- **检查清单**: `CHECKLIST.md`
- **实施摘要**: `IMPLEMENTATION_SUMMARY.md`

---

## 💡 提示

- 首次生成可能需要 20-30 秒
- IPFS 图片加载可能较慢，请耐心等待
- 本地测试不需要真实 ETH
- 提示词越详细，生成效果越好

---

**准备好了吗？开始创作你的 AI NFT！** 🎨✨

