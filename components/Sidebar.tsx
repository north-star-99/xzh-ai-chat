"use client";

import { useState } from "react";
import { Conversation } from "@/types/chat";
import { MessageSquare, Plus, Trash2, Moon, Sun, Edit2, Check, X, Sparkles, BookOpen, Search, PenTool } from "lucide-react";

export type ChatMode = "default" | "myth" | "encyclopedia" | "detective" | "creative";

export const MODES: { id: ChatMode; label: string; icon: React.ReactNode; color: string; desc: string }[] = [
  {
    id: "default",
    label: "通用模式",
    icon: <Sparkles size={14} />,
    color: "text-blue-400",
    desc: "全能助手，回答各类问题",
  },
  {
    id: "myth",
    label: "神话模式",
    icon: <span className="text-[11px]">🔮</span>,
    color: "text-purple-400",
    desc: "神话人物口吻，推演命运与未来",
  },
  {
    id: "encyclopedia",
    label: "百科模式",
    icon: <BookOpen size={14} />,
    color: "text-green-400",
    desc: "科普万事万物，知识百科全书",
  },
  {
    id: "detective",
    label: "侦探模式",
    icon: <span className="text-[11px]">🔮</span>,
    color: "text-red-400",
    desc: "命运推演，AI算命测算运势",
  },
  {
    id: "creative",
    label: "创作模式",
    icon: <PenTool size={14} />,
    color: "text-rose-400",
    desc: "写歌写文写论文，激发创作灵感",
  },
];

interface Props {
  conversations: Conversation[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onNew: () => void;
  onDelete: (id: string) => void;
  onRename: (id: string, title: string) => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
  mode: ChatMode;
  onModeChange: (mode: ChatMode) => void;
}

export default function Sidebar({
  conversations,
  activeId,
  onSelect,
  onNew,
  onDelete,
  onRename,
  theme,
  onToggleTheme,
  mode,
  onModeChange,
}: Props) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState("");

  const startEdit = (c: Conversation) => {
    setEditingId(c.id);
    setEditText(c.title);
  };
  const confirmEdit = () => {
    if (editingId && editText.trim()) onRename(editingId, editText.trim());
    setEditingId(null);
  };

  return (
    <aside className={`w-[280px] flex flex-col border-r flex-shrink-0 ${
      theme === 'dark' ? 'border-gray-800 bg-black' : 'border-gray-200 bg-gray-50'
    }`}>
      {/* 顶部 */}
      <div className={`p-3 flex items-center justify-between border-b ${
        theme === 'dark' ? 'border-gray-800' : 'border-gray-200'
      }`}>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-[10px] leading-tight text-center">
            XZH
          </div>
          <span className={`font-semibold text-sm ${theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}>XZH人工智能AI</span>
        </div>
        <button
          onClick={onToggleTheme}
          className={`p-1.5 rounded-md transition ${
            theme === 'dark' ? 'hover:bg-white/10 text-gray-400' : 'hover:bg-black/5 text-gray-600'
          }`}
          title="切换主题"
        >
          {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
        </button>
      </div>

      {/* 模式选择 */}
      <div className={`px-3 py-2 border-b ${theme === 'dark' ? 'border-gray-800' : 'border-gray-200'}`}>
        <p className={`text-[10px] mb-1.5 font-medium uppercase tracking-wider ${
          theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
        }`}>对话模式</p>
        <div className="space-y-1">
          {MODES.map((m) => (
            <button
              key={m.id}
              onClick={() => onModeChange(m.id)}
              className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs transition cursor-pointer ${
                mode === m.id
                  ? theme === 'dark' 
                    ? "bg-blue-600/20 text-blue-400 font-medium ring-1 ring-blue-500/50"
                    : "bg-blue-50 text-blue-600 font-medium ring-1 ring-blue-200"
                  : theme === 'dark'
                    ? "hover:bg-white/5 text-gray-400"
                    : "hover:bg-black/5 text-gray-600"
              }`}
              title={m.desc}
            >
              <span className={mode === m.id ? m.color : theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}>{m.icon}</span>
              <span>{m.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 新建对话 */}
      <div className="p-2">
        <button
          onClick={onNew}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition"
        >
          <Plus size={16} />
          新建对话
        </button>
      </div>

      {/* 对话列表 */}
      <div className="flex-1 overflow-y-auto px-2 pb-2 space-y-0.5">
        {conversations.length === 0 && (
          <div className={`text-center text-xs mt-8 px-2 ${
            theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
          }`}>
            暂无对话
          </div>
        )}
        {conversations.map((c) => (
          <div
            key={c.id}
            className={`group flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition text-sm ${
              activeId === c.id
                ? theme === 'dark' 
                  ? "bg-white/10 text-gray-200"
                  : "bg-blue-50 text-gray-800"
                : theme === 'dark'
                  ? "hover:bg-white/5 text-gray-400"
                  : "hover:bg-black/5 text-gray-600"
            }`}
            onClick={() => onSelect(c.id)}
          >
            {editingId === c.id ? (
              <>
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") confirmEdit();
                    if (e.key === "Escape") setEditingId(null);
                  }}
                  autoFocus
                  className={`flex-1 border border-blue-500 rounded px-1.5 py-0.5 text-sm outline-none ${
                    theme === 'dark' ? 'bg-gray-900 text-gray-200' : 'bg-white text-gray-800'
                  }`}
                  onClick={(e) => e.stopPropagation()}
                />
                <button onClick={(e) => { e.stopPropagation(); confirmEdit(); }} className={`p-0.5 hover:text-green-500 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                  <Check size={14} />
                </button>
                <button onClick={(e) => { e.stopPropagation(); setEditingId(null); }} className={`p-0.5 hover:text-red-500 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                  <X size={14} />
                </button>
              </>
            ) : (
              <>
                <MessageSquare size={14} className={`flex-shrink-0 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`} />
                <span className={`flex-1 truncate ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>{c.title}</span>
                <button
                  onClick={(e) => { e.stopPropagation(); startEdit(c); }}
                  className={`opacity-0 group-hover:opacity-100 p-0.5 hover:text-blue-400 transition ${
                    theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
                  }`}
                  title="重命名"
                >
                  <Edit2 size={12} />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); onDelete(c.id); }}
                  className={`opacity-0 group-hover:opacity-100 p-0.5 hover:text-red-400 transition ${
                    theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
                  }`}
                  title="删除"
                >
                  <Trash2 size={12} />
                </button>
              </>
            )}
          </div>
        ))}
      </div>

      {/* 底部 */}
      <div className={`p-3 border-t text-xs ${
        theme === 'dark' ? 'border-gray-800 text-gray-500' : 'border-gray-200 text-gray-400'
      }`}>
        <div className="flex items-center justify-between">
          <span>{conversations.length} 个{MODES.find(m => m.id === mode)?.label.replace('模式', '') || ''}对话</span>
          <span className="text-[10px]">本地存储</span>
        </div>
      </div>
    </aside>
  );
}
