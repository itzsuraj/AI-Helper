"use client";
import ChatMessage from "./components/ChatMessage";

import { useEffect, useRef, useState } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

type Chat = {
  id: string;
  title: string;
  messages: Message[];
};

function newChat(): Chat {
  return { id: crypto.randomUUID(), title: "New Chat", messages: [] };
}

export default function Home() {
  const [chats, setChats] = useState<Chat[]>([newChat()]);
  const [activeChatId, setActiveChatId] = useState<string>(chats[0].id);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);

  const activeChat = chats.find((c) => c.id === activeChatId)!;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeChat.messages, loading]);

  function updateChat(id: string, messages: Message[]) {
    setChats((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        const firstUser = messages.find((m) => m.role === "user");
        const title = firstUser
          ? firstUser.content.slice(0, 40) + (firstUser.content.length > 40 ? "…" : "")
          : "New Chat";
        return { ...c, messages, title };
      })
    );
  }

  function startNewChat() {
    const chat = newChat();
    setChats((prev) => [chat, ...prev]);
    setActiveChatId(chat.id);
    setInput("");
  }

  function deleteChat(id: string) {
    setChats((prev) => {
      const remaining = prev.filter((c) => c.id !== id);
      if (remaining.length === 0) {
        const fresh = newChat();
        setActiveChatId(fresh.id);
        return [fresh];
      }
      if (id === activeChatId) setActiveChatId(remaining[0].id);
      return remaining;
    });
  }

  async function sendMessage() {
    if (!input.trim() || loading) return;

    const userMessage: Message = { role: "user", content: input };
    const updatedMessages = [...activeChat.messages, userMessage];

    updateChat(activeChatId, updatedMessages);
    setInput("");
    setLoading(true);

    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: updatedMessages }),
    });

    // Read the stream
    const reader = response.body!.getReader();
    const decoder = new TextDecoder();
    let aiText = "";

    // Add empty assistant message first
    const withAi: Message[] = [...updatedMessages, { role: "assistant", content: "" }];
    updateChat(activeChatId, withAi);
    setLoading(false);

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      aiText += decoder.decode(value, { stream: true });

      // Update the last message (assistant) with accumulated text
      updateChat(activeChatId, [
        ...updatedMessages,
        { role: "assistant", content: aiText },
      ]);
    }
  }

  return (
    <div className="flex h-screen bg-gray-950 text-white overflow-hidden">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "w-64" : "w-0"
        } transition-all duration-300 overflow-hidden shrink-0 bg-gray-900 flex flex-col ${
          sidebarOpen ? "border-r border-gray-800" : ""
        }`}
      >
        <div className="w-64 p-4 flex items-center justify-between border-b border-gray-800">
          <span className="font-bold text-blue-400 text-lg">⚡ DevHelper</span>
          <button
            onClick={startNewChat}
            title="New chat"
            className="text-gray-400 hover:text-white text-xl leading-none"
          >
            +
          </button>
        </div>

        <div className="w-64 flex-1 overflow-y-auto py-2">
          {chats.map((chat) => (
            <div
              key={chat.id}
              onClick={() => {
                setActiveChatId(chat.id);
                setSidebarOpen(false);
              }}
              className={`group flex items-center justify-between px-3 py-2 mx-2 rounded-lg cursor-pointer text-sm ${
                chat.id === activeChatId
                  ? "bg-gray-700 text-white"
                  : "text-gray-400 hover:bg-gray-800 hover:text-white"
              }`}
            >
              <span className="truncate flex-1 min-w-0">{chat.title}</span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deleteChat(chat.id);
                }}
                className="ml-2 text-gray-500 hover:text-red-400 shrink-0"
                title="Delete chat"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </aside>

      {/* Main */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Topbar */}
        <header className="flex items-center gap-3 px-4 py-3 border-b border-gray-800 bg-gray-950">
          <button
            onClick={() => setSidebarOpen((o) => !o)}
            className="text-gray-400 hover:text-white text-xl"
            title="Toggle sidebar"
          >
            ☰
          </button>
          <span className="text-sm text-gray-400 truncate">{activeChat.title}</span>
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-6 flex flex-col gap-4">
          {activeChat.messages.length === 0 && (
            <p className="text-gray-600 text-center mt-32 text-lg">
              Ask me anything about coding…
            </p>
          )}
         {activeChat.messages.map((msg, i) => (
  <ChatMessage key={i} role={msg.role} content={msg.content} />
))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-gray-800 text-gray-400 px-4 py-3 rounded-2xl rounded-bl-sm text-sm">
                <span className="animate-pulse">Thinking…</span>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="px-4 py-4 border-t border-gray-800 bg-gray-950">
          <div className="flex gap-2 max-w-3xl mx-auto">
            <input
              className="flex-1 bg-gray-800 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-500"
              placeholder="Ask a coding question…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage()}
            />
            <button
              onClick={sendMessage}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 px-5 py-3 rounded-xl text-sm font-semibold transition-colors"
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
