# ✅ AI Prompt Mint - 实施检查清单

## 📋 部署前检查 (Pre-Deployment Checklist)

### 1. API 密钥配置 (API Keys Configuration)

- [ ] **OpenAI API Key**
  - [ ] 已注册 OpenAI 账号
  - [ ] 已添加支付方式
  - [ ] 已生成 API 密钥
  - [ ] 密钥以 `sk-` 开头
  - [ ] 已添加到 `.env.local` 文件

- [ ] **Pinata API Keys**
  - [ ] 已注册 Pinata 账号
  - [ ] 已生成 API Key
  - [ ] 已生成 API Secret
  - [ ] 已添加到 `.env.local` 文件
  - [ ] 已测试 Pinata 连接

### 2. 环境配置 (Environment Setup)

- [ ] **依赖安装**
  ```bash
  yarn install  # 在项目根目录运行
  ```

- [ ] **环境变量文件**
  - [ ] 创建 `packages/nextjs/.env.local`
  - [ ] 包含所有必需的密钥
  - [ ] 文件不在版本控制中（.gitignore）

- [ ] **环境变量验证**
  ```env
  OPENAI_API_KEY=sk-...
  PINATA_API_KEY=...
  PINATA_SECRET_KEY=...
  ```

### 3. 智能合约 (Smart Contract)

- [ ] **合约文件**
  - [ ] `packages/hardhat/contracts/Mint.sol` 存在
  - [ ] 合约名称为 `PromptMint`
  - [ ] 包含 `mint()` 函数
  - [ ] 包含 `isPromptUsed()` 函数

- [ ] **部署脚本**
  - [ ] `packages/hardhat/deploy/deploy_mint.ts` 已更新
  - [ ] 使用正确的合约名称 `PromptMint`

- [ ] **本地部署测试**
  ```bash
  # 终端 1
  yarn chain
  
  # 终端 2
  yarn deploy
  ```

### 4. 前端应用 (Frontend Application)

- [ ] **API 路由**
  - [ ] `packages/nextjs/app/api/generate/route.ts` 存在
  - [ ] 包含 POST 处理函数
  - [ ] 集成 OpenAI
  - [ ] 集成 Pinata

- [ ] **自定义 Hook**
  - [ ] `packages/nextjs/hooks/usePromptMint.ts` 存在
  - [ ] 包含 `generateImage()` 函数
  - [ ] 包含 `mintNFT()` 函数
  - [ ] 状态管理正确

- [ ] **主页面**
  - [ ] `packages/nextjs/app/page.tsx` 已更新
  - [ ] 包含提示词输入框
  - [ ] 包含图片预览区域
  - [ ] 包含生成和铸造按钮
  - [ ] 钱包连接集成

- [ ] **类型定义**
  - [ ] `packages/nextjs/types/promptmint.ts` 存在
  - [ ] 包含所有必需的类型

### 5. 文档 (Documentation)

- [ ] **设置指南**
  - [ ] `SETUP_GUIDE.md` 存在（英文）
  - [ ] `中文使用说明.md` 存在（中文）
  - [ ] `README_PROMPTMINT.md` 存在

- [ ] **实施摘要**
  - [ ] `IMPLEMENTATION_SUMMARY.md` 存在
  - [ ] 包含完整的功能列表

---

## 🧪 功能测试 (Functional Testing)

### 测试 1: 启动应用

```bash
# 终端 1: 启动区块链
yarn chain
# ✅ 应该看到 "Started HTTP and WebSocket JSON-RPC server"

# 终端 2: 部署合约
yarn deploy
# ✅ 应该看到 "PromptMint deployed to: 0x..."

# 终端 3: 启动前端
yarn start
# ✅ 应该看到 "ready - started server on 0.0.0.0:3000"
```

### 测试 2: 访问应用

- [ ] 打开浏览器访问 `http://localhost:3000`
- [ ] 页面正常加载
- [ ] 看到 "AI Prompt Mint" 标题
- [ ] 看到渐变色背景
- [ ] 看到提示词输入框
- [ ] 看到生成和铸造按钮

### 测试 3: 钱包连接

- [ ] 点击 "Connect Wallet" 按钮
- [ ] MetaMask 弹出连接请求
- [ ] 批准连接
- [ ] 页面显示已连接状态
- [ ] 显示钱包地址

### 测试 4: 生成图片

- [ ] 在输入框中输入提示词
  ```
  测试提示词: "A cute cat sitting on a cloud, digital art"
  ```
- [ ] 点击 "Generate Image" 按钮
- [ ] 看到加载动画
- [ ] 看到进度条
- [ ] 等待 10-30 秒
- [ ] 图片显示在预览区域
- [ ] 看到 "Ready to Mint" 标记

### 测试 5: 铸造 NFT

- [ ] 确保钱包已连接
- [ ] 确保图片已生成
- [ ] 点击 "Mint NFT" 按钮
- [ ] MetaMask 弹出交易确认
- [ ] 批准交易
- [ ] 等待交易确认
- [ ] 看到成功消息
- [ ] 显示交易哈希

### 测试 6: 错误处理

- [ ] **测试空提示词**
  - 不输入任何内容
  - 点击生成按钮
  - 应该被禁用或显示错误

- [ ] **测试重复提示词**
  - 使用相同提示词铸造两次
  - 第二次应该失败
  - 显示 "PromptAlreadyUsed" 错误

- [ ] **测试未连接钱包**
  - 断开钱包连接
  - 尝试铸造
  - 应该显示 "请先连接钱包"

---

## 🔍 代码检查 (Code Review)

### API 路由检查

```typescript
// packages/nextjs/app/api/generate/route.ts
- [ ] 导入 OpenAI
- [ ] 导入 uploadToPinata 相关函数
- [ ] POST 函数存在
- [ ] 验证 OPENAI_API_KEY
- [ ] 验证 PINATA 密钥
- [ ] 调用 openai.images.generate()
- [ ] 上传图片到 IPFS
- [ ] 上传元数据到 IPFS
- [ ] 返回正确的响应格式
```

### Hook 检查

```typescript
// packages/nextjs/hooks/usePromptMint.ts
- [ ] 导入必要的 hooks
- [ ] 使用 useScaffoldWriteContract
- [ ] generateImage 函数实现
- [ ] mintNFT 函数实现
- [ ] 状态管理正确
- [ ] 错误处理完整
```

### 页面检查

```typescript
// packages/nextjs/app/page.tsx
- [ ] 导入 usePromptMint
- [ ] 使用 useState 管理 prompt
- [ ] 调用 generateImage
- [ ] 调用 mintNFT
- [ ] 显示加载状态
- [ ] 显示错误消息
- [ ] 显示成功消息
- [ ] 响应式设计
```

---

## 🚀 部署检查 (Deployment Checklist)

### 本地部署

- [ ] 所有 3 个终端正常运行
- [ ] 没有错误消息
- [ ] 可以访问 http://localhost:3000
- [ ] 所有功能正常工作

### 测试网部署（可选）

- [ ] 配置测试网 RPC
- [ ] 准备部署账户私钥
- [ ] 从水龙头获取测试币
- [ ] 部署合约到测试网
- [ ] 更新前端配置
- [ ] 测试完整流程

### 生产部署（可选）

- [ ] 智能合约已审计
- [ ] 在测试网充分测试
- [ ] 准备主网部署
- [ ] 配置生产环境变量
- [ ] 部署前端到 Vercel
- [ ] 监控和日志设置

---

## 📊 性能检查 (Performance Check)

- [ ] **图片生成时间**
  - 应该在 10-30 秒内完成
  - 显示进度反馈

- [ ] **IPFS 上传**
  - 图片上传成功
  - 元数据上传成功
  - 返回有效的 CID

- [ ] **交易确认**
  - 本地网络: < 5 秒
  - 测试网: 10-30 秒
  - 主网: 根据 gas 价格

- [ ] **页面加载**
  - 首次加载 < 3 秒
  - 交互响应快速

---

## 🔒 安全检查 (Security Check)

- [ ] **环境变量**
  - `.env.local` 不在 git 中
  - 密钥不暴露在前端代码
  - 使用 `.env.example` 作为模板

- [ ] **智能合约**
  - 使用 ReentrancyGuard
  - 输入验证完整
  - 没有已知漏洞

- [ ] **API 安全**
  - 输入验证
  - 错误不泄露敏感信息
  - 考虑添加速率限制

---

## 📱 浏览器兼容性 (Browser Compatibility)

测试以下浏览器：

- [ ] Chrome/Edge (推荐)
- [ ] Firefox
- [ ] Safari
- [ ] Brave

每个浏览器测试：
- [ ] 页面正常显示
- [ ] 钱包连接正常
- [ ] 图片生成正常
- [ ] 铸造功能正常

---

## 🎯 最终验证 (Final Verification)

### 完整流程测试

1. [ ] 启动所有服务
2. [ ] 访问应用
3. [ ] 连接钱包
4. [ ] 输入提示词: "A beautiful sunset over mountains, oil painting style"
5. [ ] 生成图片
6. [ ] 等待 IPFS 上传
7. [ ] 铸造 NFT
8. [ ] 确认交易
9. [ ] 验证 NFT 已铸造
10. [ ] 检查区块浏览器

### 错误场景测试

1. [ ] 测试无效提示词
2. [ ] 测试重复提示词
3. [ ] 测试网络断开
4. [ ] 测试钱包拒绝
5. [ ] 测试 API 密钥错误

---

## ✅ 完成标准 (Completion Criteria)

项目被认为完成当：

- ✅ 所有依赖已安装
- ✅ 所有 API 密钥已配置
- ✅ 智能合约成功部署
- ✅ 前端应用正常运行
- ✅ 可以生成 AI 图片
- ✅ 可以上传到 IPFS
- ✅ 可以铸造 NFT
- ✅ 所有文档已创建
- ✅ 基本测试通过

---

## 🐛 常见问题快速修复 (Quick Fixes)

### 问题 1: "OPENAI_API_KEY is not configured"
```bash
# 检查环境变量
cd packages/nextjs
cat .env.local | grep OPENAI

# 如果没有，添加：
echo "OPENAI_API_KEY=sk-your-key" >> .env.local

# 重启服务
yarn start
```

### 问题 2: "Pinata upload failed"
```bash
# 检查 Pinata 密钥
cat .env.local | grep PINATA

# 验证密钥格式
# API Key 应该是字母数字字符串
# Secret 应该是较长的字母数字字符串
```

### 问题 3: "Contract not deployed"
```bash
# 重新部署
yarn deploy

# 检查部署日志
# 应该看到合约地址
```

### 问题 4: "Transaction failed"
```bash
# 检查账户余额
# 在 MetaMask 中查看

# 如果是本地网络，重启 chain
yarn chain
yarn deploy
```

---

## 📞 获取帮助 (Getting Help)

如果遇到问题：

1. **查看文档**
   - SETUP_GUIDE.md
   - 中文使用说明.md
   - IMPLEMENTATION_SUMMARY.md

2. **检查日志**
   - 浏览器控制台
   - 终端输出
   - 网络请求

3. **验证配置**
   - 环境变量
   - API 密钥
   - 网络连接

4. **参考资源**
   - Scaffold-ETH 2 文档
   - OpenAI 文档
   - Pinata 文档

---

**最后更新**: 2025-11-28
**版本**: 1.0.0

祝你部署顺利！🚀

