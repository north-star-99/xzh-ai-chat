# AI Chat — 豆包风格 AI 聊天应用

一个类似豆包的 AI 聊天问答 Web 应用 MVP，基于 Next.js 15 + Vercel AI SDK。

## ✨ 功能

- ✅ 多轮对话（流式输出，打字机效果）
- ✅ 多会话管理（新建 / 切换 / 重命名 / 删除）
- ✅ Markdown 渲染（代码高亮、表格、列表）
- ✅ 暗色 / 亮色主题切换
- ✅ 本地持久化（localStorage）
- ✅ 自适应输入框
- ✅ 响应式布局

## 🚀 快速开始

### 1. 安装依赖

```bash
cd C:\Users\Lenovo\doubao-clone
npm install
```

### 2. 配置 API Key（必填）

编辑 `.env.local`：

```bash
# DeepSeek（推荐，便宜，国内可用）
# 申请: https://platform.deepseek.com/
DEEPSEEK_API_KEY=sk-你的密钥

# 或使用 OpenAI
# OPENAI_API_KEY=sk-你的密钥

# 或使用智谱
# ZHIPU_API_KEY=你的密钥
```

### 3. 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000 即可使用。

### 4. 构建生产版本

```bash
npm run build
npm run start
```

## 🔧 配置说明

在 `.env.local` 中可配置：

| 变量 | 说明 | 默认值 |
|------|------|--------|
| `DEEPSEEK_API_KEY` | DeepSeek API 密钥 | - |
| `OPENAI_API_KEY` | OpenAI API 密钥 | - |
| `ZHIPU_API_KEY` | 智谱 API 密钥 | - |
| `DASHSCOPE_API_KEY` | 通义千问 API 密钥 | - |
| `DEFAULT_PROVIDER` | 默认供应商 | `deepseek` |
| `DEFAULT_MODEL` | 默认模型 | `deepseek-chat` |

### 支持的供应商

- **DeepSeek**（推荐，国内可用，便宜）：`deepseek-chat` / `deepseek-reasoner`
- **OpenAI**：`gpt-4o` / `gpt-4o-mini`
- **智谱 GLM**：`glm-4` / `glm-4-flash`
- **通义千问**：`qwen-plus` / `qwen-turbo`

## 📁 项目结构

```
doubao-clone/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts       # 流式聊天 API
│   ├── globals.css            # 全局样式
│   ├── layout.tsx             # 根布局
│   └── page.tsx               # 首页
├── components/
│   ├── ChatApp.tsx            # 主应用容器
│   ├── Sidebar.tsx            # 侧边栏（会话列表）
│   └── ChatArea.tsx           # 聊天区域
├── types/
│   └── chat.ts                # 类型定义
├── .env.example               # 环境变量示例
├── .env.local                 # 你的密钥（不入 git）
├── next.config.mjs
├── tailwind.config.ts
└── package.json
```

## 🎯 下一步可加的功能

- [ ] 联网搜索（接 Tavily/Bing Search API）
- [ ] 文件上传问答（PDF/Word 解析）
- [ ] 图片生成（DALL-E / SD）
- [ ] 语音输入输出（Whisper + TTS）
- [ ] 提示词模板 / 智能体角色
- [ ] 对话导出（Markdown / JSON）
- [ ] 多端同步（需后端）

## 📝 技术栈

- **框架**: Next.js 15 (App Router)
- **UI**: Tailwind CSS + Lucide Icons
- **AI SDK**: Vercel AI SDK 4.0
- **Markdown**: react-markdown + remark-gfm
- **代码高亮**: react-syntax-highlighter
- **语言**: TypeScript

## ⚠️ 注意

- 必须配置至少一个 API Key 才能使用
- 会话保存在浏览器 localStorage，清除浏览器数据会丢失
- API 调用费用由你使用的供应商计费
