"use client";

import { useState, useEffect, useRef } from "react";
import Sidebar, { ChatMode } from "./Sidebar";
import ChatArea from "./ChatArea";
import { Conversation, Message } from "@/types/chat";

const STORAGE_KEY = "ai-chat-conversations";

// 右侧描述文字（占位，可后续添加）
function RightDescription({ theme }: { theme: "light" | "dark" }) {
  return (
    <div className="absolute right-8 top-1/2 -translate-y-1/2 z-10 hidden md:block">
      <div className="text-right space-y-3">
        <p className={`text-sm leading-relaxed ${
          theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
        }`}>
          从图灵测试到深度学习
        </p>
        <p className={`text-base font-medium ${
          theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
        }`}>
          AI 正在重塑人类文明的边界
        </p>
        <p className={`text-sm ${
          theme === 'dark' ? 'text-indigo-300' : 'text-indigo-500'
        }`}>
          智能时代，已来
        </p>
      </div>
    </div>
  );
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  createdAt: number;
  updatedAt: number;
  mode: string;
}

function loadSessions(): ChatSession[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const list = JSON.parse(raw);
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function saveSessions(list: ChatSession[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch (e) {
    console.error("保存会话失败:", e);
  }
}

export default function ChatApp() {
  const [allConversations, setAllConversations] = useState<ChatSession[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [streamingId, setStreamingId] = useState<string | null>(null);
  const [mode, setMode] = useState<ChatMode>("default");
  const [showSplash, setShowSplash] = useState(true);
  const [splashFading, setSplashFading] = useState(false);
  const loaded = useRef(false);

  useEffect(() => {
    const t = (localStorage.getItem("theme") as "light" | "dark") || "dark";
    setTheme(t);
    if (t === "dark") document.documentElement.classList.add("dark");
  }, []);

  useEffect(() => {
    const list = loadSessions();
    if (list.length > 0) {
      setAllConversations(list);
      const modeSessions = list.filter((c) => c.mode === mode);
      if (modeSessions.length > 0) {
        setActiveId(modeSessions[0].id);
      } else {
        setActiveId(list[0].id);
      }
    } else {
      const c = createNew(mode);
      setAllConversations([c]);
      setActiveId(c.id);
    }
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    saveSessions(allConversations);
  }, [allConversations]);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    localStorage.setItem("theme", next);
    document.documentElement.classList.toggle("dark", next === "dark");
  };

  const createNew = (m: string = mode): ChatSession => ({
    id: uid(),
    title: "新对话",
    messages: [],
    createdAt: Date.now(),
    updatedAt: Date.now(),
    mode: m,
  });

  const handleModeChange = (newMode: ChatMode) => {
    setMode(newMode);
    const modeSessions = allConversations.filter((c) => c.mode === newMode);
    if (modeSessions.length > 0) {
      setActiveId(modeSessions[0].id);
    } else {
      const c = createNew(newMode);
      setAllConversations((prev) => [c, ...prev]);
      setActiveId(c.id);
    }
  };

  const conversations = allConversations.filter((c) => c.mode === mode);

  const handleNew = () => {
    const c = createNew(mode);
    setAllConversations((p) => [c, ...p]);
    setActiveId(c.id);
  };

  const handleSelect = (id: string) => setActiveId(id);

  const handleDelete = (id: string) => {
    setAllConversations((prev) => {
      const next = prev.filter((c) => c.id !== id);
      if (next.length === 0) {
        const c = createNew(mode);
        setActiveId(c.id);
        return [c];
      }
      if (activeId === id) {
        const modeNext = next.filter((c) => c.mode === mode);
        if (modeNext.length > 0) {
          setActiveId(modeNext[0].id);
        } else {
          setActiveId(next[0].id);
        }
      }
      return next;
    });
  };

  const handleRename = (id: string, title: string) => {
    setAllConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, title, updatedAt: Date.now() } : c))
    );
  };

  const handleSend = async (content: string) => {
    if (!activeId || !content.trim() || streamingId) return;
    const userMsg: Message = {
      id: uid(),
      role: "user",
      content: content.trim(),
      createdAt: Date.now(),
    };
    const aiId = uid();
    const aiMsg: Message = {
      id: aiId,
      role: "assistant",
      content: "",
      createdAt: Date.now(),
    };

    const current = allConversations.find((c) => c.id === activeId);
    const history = current?.messages || [];
    const isFirst = history.length === 0;
    const newTitle = isFirst ? content.trim().slice(0, 20) : current?.title;

    setAllConversations((prev) =>
      prev.map((c) =>
        c.id === activeId
          ? {
              ...c,
              title: newTitle || c.title,
              messages: [...c.messages, userMsg, aiMsg],
              updatedAt: Date.now(),
            }
          : c
      )
    );
    setStreamingId(aiId);

    try {
      const payload = [...history, userMsg].map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: payload, mode }),
      });

      if (!res.ok || !res.body) {
        const err = await res.json().catch(() => ({ error: "请求失败" }));
        updateMessage(activeId, aiId, `⚠️ ${err.error || "请求失败"}`);
        setStreamingId(null);
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let accumulated = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        if (buffer) {
          accumulated += buffer;
          buffer = "";
          updateMessage(activeId, aiId, accumulated);
        }
      }
    } catch (e: any) {
      updateMessage(
        activeId,
        aiId,
        `⚠️ 网络错误: ${e?.message || "未知错误"}`
      );
    } finally {
      setStreamingId(null);
    }
  };

  const updateMessage = (convId: string, msgId: string, content: string) => {
    setAllConversations((prev) =>
      prev.map((c) =>
        c.id === convId
          ? {
              ...c,
              messages: c.messages.map((m) =>
                m.id === msgId ? { ...m, content } : m
              ),
              updatedAt: Date.now(),
            }
          : c
      )
    );
  };

  const active =
    allConversations.find((c) => c.id === activeId) ||
    conversations[0] ||
    allConversations[0] ||
    null;

  // ═══════════════════════════════════════════════════════
  // 开屏欢迎页
  // ═══════════════════════════════════════════════════════
  if (showSplash) {
    const particles = Array.from({ length: 20 }, (_, i) => i);
    const seed = 42;
    const seededRandom = (i: number) => {
      const x = Math.sin(seed + i * 13.37) * 43758.5453;
      return x - Math.floor(x);
    };
    return (
      <div
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center cursor-pointer select-none transition-opacity duration-700 ${
          splashFading 
            ? "opacity-0" 
            : theme === 'dark' 
              ? "opacity-100 bg-black" 
              : "opacity-100 bg-white"
        }`}
        onClick={() => {
          setSplashFading(true);
          setTimeout(() => setShowSplash(false), 700);
        }}
        style={{ overflow: "hidden" }}
      >
        {/* 左下角AI形象照 - 新图（呼吸光晕效果） */}
        <div className="absolute z-20" style={{ bottom: '-60px', left: '-20px' }}>
          <img 
            src="/ai-avatar-new-fixed.png" 
            alt="AI Avatar" 
            className="w-[450px] h-auto opacity-95 ai-avatar-breathe"
          />
        </div>

        {/* 右上角扫描线装饰 */}
        <div className="absolute top-0 right-10 w-px h-32 opacity-40 hidden md:block">
          <div
            className="w-full h-10 bg-gradient-to-b from-indigo-400 to-transparent"
            style={{ animation: "scanLine 2.5s ease-in-out infinite" }}
          />
        </div>

        {/* 右侧描述文字 */}
        <RightDescription theme={theme} />

        {/* 网格背景 */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(99,102,241,0.07) 1px, transparent 1px),
              linear-gradient(90deg, rgba(99,102,241,0.07) 1px, transparent 1px)
            `,
            backgroundSize: "48px 48px",
          }}
        />

        {/* 中心紫色发光 */}
        <div
          className="absolute"
          style={{
            width: 500,
            height: 500,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(99,102,241,0.3) 0%, rgba(139,92,246,0.12) 40%, transparent 70%)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            animation: "glowPulse 3s ease-in-out infinite",
          }}
        />

        {/* 轨道光环1（大） */}
        <div
          className="absolute"
          style={{
            width: 380,
            height: 380,
            borderRadius: "50%",
            border: "1px solid rgba(99,102,241,0.2)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            animation: "orbit 25s linear infinite",
          }}
        />
        {/* 轨道光环2（更大） */}
        <div
          className="absolute"
          style={{
            width: 540,
            height: 540,
            borderRadius: "50%",
            border: "1px solid rgba(139,92,246,0.12)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            animation: "orbit 40s linear infinite reverse",
          }}
        />
        {/* 轨道光环3（虚线） */}
        <div
          className="absolute"
          style={{
            width: 440,
            height: 440,
            borderRadius: "50%",
            border: "1px dashed rgba(168,85,247,0.15)",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            animation: "orbit 35s linear infinite",
          }}
        />

        {/* 粒子 */}
        {particles.map((i) => {
          const size = 2 + (i % 4) * 2;
          const left = seededRandom(i) * 100;
          const top = 55 + seededRandom(i + 100) * 45;
          const colors = [
            "rgba(99,102,241,0.9)",
            "rgba(139,92,246,0.8)",
            "rgba(59,130,246,0.8)",
            "rgba(168,85,247,0.7)",
            "rgba(6,182,212,0.7)",
          ];
          const color = colors[i % colors.length];
          const duration = 4 + (i % 5);
          const delay = (i * 0.35) % 5;
          return (
            <div
              key={i}
              className="splash-particle"
              style={{
                width: size,
                height: size,
                left: `${left}%`,
                top: `${top}%`,
                background: color,
                boxShadow: `0 0 ${size * 2}px ${color}`,
                animation: `particleUp ${duration}s ease-in-out ${delay}s infinite, particleDrift ${duration * 1.5}s ease-in-out ${delay}s infinite`,
              }}
            />
          );
        })}

        {/* 小光点装饰 */}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const angle = (i / 6) * Math.PI * 2;
          const radius = 200 + i * 30;
          const colors2 = ["#6366f1", "#8b5cf6", "#3b82f6", "#a855f7", "#06b6d4", "#818cf8"];
          return (
            <div
              key={`dot-${i}`}
              className="absolute rounded-full"
              style={{
                width: 4,
                height: 4,
                background: colors2[i],
                boxShadow: `0 0 8px ${colors2[i]}`,
                top: `calc(50% + ${Math.sin(angle) * radius}px)`,
                left: `calc(50% + ${Math.cos(angle) * radius}px)`,
                transform: "translate(-50%, -50%)",
                opacity: 0.6,
              }}
            />
          );
        })}

        {/* 文字内容 */}
        <div className="relative z-10 flex flex-col items-center">
          <h1
            className={`text-4xl md:text-5xl lg:text-6xl font-extrabold text-center leading-tight px-8 ${
              theme === 'dark' ? 'text-white' : 'text-gray-800'
            }`}
            style={
              theme === 'dark' 
                ? { textShadow: "0 0 40px rgba(99,102,241,0.5), 0 0 80px rgba(139,92,246,0.3)" }
                : {}
            }
          >
            颠覆你的认知
            <br />
            开创AI新征程
          </h1>
          <p className={`mt-8 text-sm md:text-base tracking-widest animate-pulse ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
          }`}>
            点击任意画面进入AI世界
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex h-screen overflow-hidden ${
      theme === 'dark' ? 'bg-black text-gray-200' : 'bg-white text-gray-800'
    }`}>
      {sidebarOpen && (
        <Sidebar
          conversations={conversations}
          activeId={activeId}
          onSelect={handleSelect}
          onNew={handleNew}
          onDelete={handleDelete}
          onRename={handleRename}
          theme={theme}
          onToggleTheme={toggleTheme}
          mode={mode}
          onModeChange={handleModeChange}
        />
      )}
      <ChatArea
        conversation={active}
        onSend={handleSend}
        onToggleSidebar={() => setSidebarOpen((v) => !v)}
        sidebarOpen={sidebarOpen}
        isStreaming={streamingId !== null}
        mode={mode}
        theme={theme}
      />
    </div>
  );
}
