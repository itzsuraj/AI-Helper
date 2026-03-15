# ⚡ DevHelper AI

A fast, streaming AI-powered developer assistant built with Next.js and Groq. Ask coding questions, get instant answers with syntax-highlighted code examples — all in a clean chat interface.

🔗 **Live Demo**: [https://ai-helper-tawny.vercel.app](https://ai-helper-tawny.vercel.app)

---

## ✨ Features

- 🤖 **AI-Powered Responses** — Powered by Llama 3.3 70B via Groq API
- ⚡ **Streaming Responses** — Text streams word by word in real time, like ChatGPT
- 🧠 **Conversation History** — Full context maintained across each chat session
- 💬 **Multiple Chat Sessions** — Create, switch between, and delete chats
- 🎨 **Syntax Highlighting** — Beautiful code blocks with language labels
- 📋 **Copy Code Button** — One click to copy any code snippet
- 📱 **Collapsible Sidebar** — Clean, distraction-free UI
- 🔐 **Secure API Calls** — API keys never exposed to the browser

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| AI Model | Llama 3.3 70B (via Groq) |
| Streaming | Web Streams API |
| Markdown | react-markdown |
| Code Highlighting | react-syntax-highlighter |
| Deployment | Vercel |

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/devhelper-ai.git
cd devhelper-ai
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env.local` file in the root directory:

```
GROQ_API_KEY=your-groq-api-key-here
```

Get your free API key at [console.groq.com](https://console.groq.com)

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
devhelper-ai/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts        # Backend API route — calls Groq
│   ├── components/
│   │   └── ChatMessage.tsx     # Message UI with syntax highlighting
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Main chat interface
│   └── globals.css             # Global styles
├── public/                     # Static assets
├── .env.local                  # API keys (never commit this)
├── next.config.ts
└── tailwind.config.ts
```

---

## 🧠 How It Works

1. User types a message in the chat input
2. Frontend sends the **full conversation history** to `/api/chat`
3. The API route calls **Groq's Llama model** with streaming enabled
4. Response streams back as plain text chunks via the **Web Streams API**
5. Frontend reads the stream and updates the UI in real time

This architecture ensures:
- The API key stays **server-side only**
- The AI has **full conversation context** for follow-up questions
- Users see responses **instantly** without waiting for the full reply

---

## 🔑 Environment Variables

| Variable | Description | Where to get it |
|---|---|---|
| `GROQ_API_KEY` | Groq API key for LLM access | [console.groq.com](https://console.groq.com) |

---

## 📦 Deployment

This project is deployed on **Vercel**. To deploy your own:

1. Push your code to GitHub
2. Import the repo on [vercel.com](https://vercel.com)
3. Add `GROQ_API_KEY` in Environment Variables
4. Deploy!

---

## 🤝 Contributing

Feel free to open issues or submit PRs. Some ideas for future features:

- [ ] Persist chats to a database
- [ ] User authentication
- [ ] Export chat as markdown
- [ ] Custom system prompt per chat
- [ ] RAG — upload your own documents

---

## 📄 License

MIT License — free to use and modify.

---

Built with ❤️ as a learning project for AI-augmented web development.