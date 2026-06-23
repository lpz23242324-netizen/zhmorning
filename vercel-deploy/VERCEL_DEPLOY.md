# 重明天启 - Vercel 部署指南

## 部署概述

已将项目配置为可在 Vercel 上免费部署。

## 目录结构

```
vercel-deploy/
├── api/                    # Serverless Functions
│   ├── calculate.js       # 计算人格 API
│   ├── chat.js            # AI对话 API
│   ├── report.js          # 完整报告 API
│   ├── tts.js             # 语音合成 API
│   └── 重明天启知识库_完整版.md
├── scripts/
│   └── main.js            # 前端逻辑（已修改为相对路径）
├── index.html             # 主页
├── grandma.png            # 头像图片
├── bg_reference.png       # 背景图片
├── package.json           # Node.js 配置
├── vercel.json            # Vercel 配置
└── .env.example           # 环境变量模板
```

## 部署步骤

### 方法一：Vercel CLI 部署

1. **安装 Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **登录 Vercel**
   ```bash
   vercel login
   ```

3. **部署**
   ```bash
   cd F:/cctrain/vercel-deploy
   vercel
   ```

### 方法二：GitHub 导入部署（推荐）

1. **创建 GitHub 仓库**
   - 在 GitHub 创建新仓库
   - 推送代码到仓库:
   ```bash
   cd F:/cctrain/vercel-deploy
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/你的用户名/仓库名.git
   git push -u origin main
   ```

2. **在 Vercel 导入**
   - 访问 https://vercel.com/new
   - 选择 "Import Git Repository"
   - 选择刚创建的仓库
   - 点击 "Deploy"

### 方法三：直接上传部署

1. 访问 https://vercel.com/new
2. 选择 "Create a New Project"
3. 选择 "Import Third-Party Git Repository"
4. 输入仓库URL或手动上传文件

## 环境变量配置

**重要**: 部署后必须设置环境变量。

在 Vercel Dashboard -> 项目 -> Settings -> Environment Variables 中添加:

| 变量名 | 值 |
|--------|-----|
| MINIMAX_API_KEY | sk-cp-HRE7-jsOgyL-FzsjorpqlDdqQsR5iXzd0U98hj62JGU1TScC31a3ku1PuRH3PCOEMuASl5qc9P3Oy1UEKr9GhUuc5MpC4UBG8814G3q1QnPm-5e2GhQIvbs |

## API 端点

部署后可用以下API:

| 端点 | 方法 | 描述 |
|------|------|------|
| `/api/calculate` | POST | 计算人格数字 |
| `/api/chat` | POST | AI对话 |
| `/api/report` | POST | 生成完整报告 |
| `/api/tts` | POST | 语音合成 |

## 本地测试

```bash
cd F:/cctrain/vercel-deploy
npx vercel dev
```

然后访问 http://localhost:3000

## 注意事项

1. **Serverless 函数限制**: Vercel 免费版有执行时间限制（10秒），AI API 调用可能超时
2. **带宽限制**: 免费版每月 100GB 带宽
3. **冷启动**: 函数不常用时会有冷启动延迟
4. **知识库**: 已将知识库文件复制到 API 目录，避免跨目录引用问题
5. **TTS 音频**: 已修改为返回 base64 数据而非文件路径，适配无状态环境

## 自定义域名（可选）

1. 在 Vercel Dashboard 中进入项目
2. Settings -> Domains
3. 添加你的域名
4. 按提示配置 DNS
