import React, { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Send, Bot, User, Menu, PanelLeftClose } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  createdAt?: number;
}

interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  createdAt: number;
  updatedAt: number;
  mode: string;
}

interface ChatAreaProps {
  conversation: Conversation | null;
  onSend: (content: string) => void;
  onToggleSidebar: () => void;
  sidebarOpen: boolean;
  isStreaming: boolean;
  mode: string;
  theme: 'light' | 'dark';
}

export default function ChatArea({ conversation, onSend, onToggleSidebar, sidebarOpen, isStreaming, mode, theme }: ChatAreaProps) {
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversation?.messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isStreaming) return;
    onSend(inputValue);
    setInputValue('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const messages = conversation?.messages || [];

  return (
    <main className={'flex-1 flex flex-col overflow-hidden ' + (theme === 'dark' ? 'bg-gradient-to-br from-[#0a0e1a] via-[#111827] to-[#0a0e1a]' : 'bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20')}>
      {/* Header */}
      <header className={'flex items-center justify-between px-4 py-3 border-b backdrop-blur-md ' + (theme === 'dark' ? 'border-gray-800 bg-[#0d1117]/80' : 'border-gray-100 bg-white/80')}>
        <div className="flex items-center gap-2">
          {!sidebarOpen && (
            <button onClick={onToggleSidebar} className="p-1.5 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition">
              <Menu size={18} className={theme === 'dark' ? 'text-gray-300' : 'text-gray-600'} />
            </button>
          )}
          <span className={'font-medium text-sm ' + (theme === 'dark' ? 'text-white' : 'text-gray-800')}>对话助手</span>
        </div>
        {sidebarOpen && (
          <button onClick={onToggleSidebar} className="p-1.5 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition">
            <PanelLeftClose size={16} className={theme === 'dark' ? 'text-gray-400' : 'text-gray-500'} />
          </button>
        )}
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full gap-6 px-4 max-w-lg mx-auto">
            {/* 模式图标 */}
            <div className={"w-20 h-20 rounded-3xl flex items-center justify-center text-3xl " + (mode === 'myth' ? 'bg-purple-500/15' : mode === 'encyclopedia' ? 'bg-blue-500/15' : mode === 'detective' ? 'bg-red-500/15' : mode === 'creative' ? 'bg-green-500/15' : theme === 'dark' ? 'bg-gray-800' : 'bg-gray-100')}>
              {mode === 'myth' ? '🔮' : mode === 'encyclopedia' ? '📖' : mode === 'detective' ? '🔮' : mode === 'creative' ? '✏️' : '✨'}
            </div>
            {/* 模式标题 */}
            <h2 className={"text-2xl font-bold text-center " + (theme === 'dark' ? 'text-white' : 'text-gray-900')}>{
              mode === 'default' ? '有什么可以帮你的' :
              mode === 'myth' ? '天地之初，宇宙之始' :
              mode === 'encyclopedia' ? '上知天文，下知地理' :
              mode === 'detective' ? '知己知彼，推演万物' :
              mode === 'creative' ? '创新创造，编织一切' : '有什么可以帮你的'
            }</h2>
            {/* 模式描述 */}
            <p className={"text-sm text-center leading-relaxed " + (theme === 'dark' ? 'text-gray-400' : 'text-gray-500')}>{
              mode === 'default' ? '发送一条消息，开始与 AI 对话' :
              mode === 'myth' ? '老夫通晓古今，上知天文下知地理，阁下有何疑问？' :
              mode === 'encyclopedia' ? '万物皆可科普，结构化知识为你呈现' :
              mode === 'detective' ? '告知你的生辰八字、性格、经历等细节，AI为你推演命运走向' :
              mode === 'creative' ? '文字、音乐、论文、剧本，你的创意我来实现' :
              '发送一条消息开始聊天'
            }</p>
            {/* 示例按钮 */}
            <div className="grid grid-cols-2 gap-2.5 w-full mt-2">
              {(
                mode === 'default' ? [
                  ['你好', '你好'],
                  ['你是谁', '你能做什么']
                ] : mode === 'myth' ? [
                  ['盘古开天辟地的故事', '上古神话'],
                  ['女娲补天为何用五色石？', '神话传说'],
                  ['推演一下我的命运如何？', '命理占卜'],
                  ['嫦娥奔月的完整始末', '仙话奇谈']
                ] : mode === 'encyclopedia' ? [
                  ['黑洞到底是什么？', '天文物理'],
                  ['人体免疫系统如何工作？', '生物医学'],
                  ['互联网的起源与发展', '科技历史'],
                  ['量子计算机的原理', '前沿科学']
                ] : mode === 'detective' ? [
                  ['帮我算一下今年的运势', '运势测算'],
                  ['我和TA合适吗？', '姻缘配对'],
                  ['我的事业该如何发展？', '事业推演'],
                  ['近期有什么需要注意的？', '趋吉避凶']
                ] : mode === 'creative' ? [
                  ['帮我写一首关于夏天的歌', '歌词创作'],
                  ['写一篇科幻短篇小说', '小说写作'],
                  ['帮我写一封商业计划书', '商业文案'],
                  ['创作一个治愈系故事', '故事创作']
                ] : [['你好', '你好'], ['你能做什么', '你能做什么']]
              ).map(([label], i) => (
                <button
                  key={i}
                  onClick={() => onSend(label)}
                  className={"text-left px-4 py-2.5 rounded-xl text-xs border transition hover:shadow-md " + (theme === 'dark' ? 'border-gray-700 bg-[#0d1117]/60 hover:bg-[#1a1f35] text-gray-300' : 'border-gray-200 bg-white hover:bg-blue-50 text-gray-700')}
                >{label}</button>
              ))}
            </div>
          </div>
        )}

        {messages.filter((m) => m.role !== 'system').map((m) => (
          <div key={m.id} className={m.role === 'user' ? 'flex justify-end' : 'flex items-start gap-3'}>
            {m.role === 'assistant' && (
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white flex-shrink-0">
                <Bot size={16} />
              </div>
            )}
            <div
              className={
                'max-w-[80%] rounded-2xl px-4 py-2.5 border shadow-lg transition-all hover:shadow-xl ' +
                (m.role === 'user'
                  ? 'rounded-tr-md bg-blue-600 text-white border-blue-700'
                  : 'rounded-tl-md ' + (theme === 'dark' ? 'bg-gradient-to-br from-gray-900 to-gray-800 border-indigo-500/20 shadow-indigo-500/10 hover:shadow-indigo-500/20' : 'bg-white border-gray-200 shadow-gray-300/50'))
              }
            >
              {m.content && (
                <div className={theme === 'dark' && m.role === 'assistant' ? 'prose prose-invert max-w-none prose-p:my-1 prose-pre:my-2' : 'prose max-w-none prose-p:my-1 prose-pre:my-2'}>
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>{m.content}</ReactMarkdown>
                </div>
              )}
            </div>
            {m.role === 'user' && (
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white flex-shrink-0">
                <User size={16} />
              </div>
            )}
          </div>
        ))}

        {/* Streaming indicator */}
        {isStreaming && (!messages.length || messages[messages.length - 1].role !== 'assistant' || !messages[messages.length - 1].content) && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white flex-shrink-0">
              <Bot size={16} />
            </div>
            <div className={'rounded-2xl rounded-tl-md px-4 py-3 border ' + (theme === 'dark' ? 'bg-gray-900 border-indigo-500/20' : 'bg-white border-gray-200')}>
              <div className="flex gap-1.5 items-center">
                <div className={'w-2 h-2 rounded-full animate-bounce ' + (theme === 'dark' ? 'bg-indigo-400' : 'bg-indigo-500')} style={{ animationDelay: '0ms' }} />
                <div className={'w-2 h-2 rounded-full animate-bounce ' + (theme === 'dark' ? 'bg-indigo-400' : 'bg-indigo-500')} style={{ animationDelay: '150ms' }} />
                <div className={'w-2 h-2 rounded-full animate-bounce ' + (theme === 'dark' ? 'bg-indigo-400' : 'bg-indigo-500')} style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className={'border-t p-4 backdrop-blur-md ' + (theme === 'dark' ? 'border-gray-800 bg-[#0d1117]/80' : 'border-gray-100 bg-white/80')}>
        <div className={'flex items-end gap-2 rounded-2xl p-2 border focus-within:border-blue-500 transition ' + (theme === 'dark' ? 'bg-gray-900/80 border-gray-700' : 'bg-gray-50 border-gray-300')}>
          <textarea
            ref={textareaRef}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="输入消息... Enter发送, Shift+Enter换行"
            rows={1}
            className={'flex-1 bg-transparent resize-none outline-none px-2 py-2 text-sm max-h-[200px] min-h-[40px] ' + (theme === 'dark' ? 'text-gray-200 placeholder-gray-500' : 'text-gray-800 placeholder-gray-400')}
            disabled={isStreaming}
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isStreaming}
            className={'w-9 h-9 rounded-lg text-white flex items-center justify-center transition flex-shrink-0 ' + (inputValue.trim() && !isStreaming ? 'bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-500/25' : 'bg-gray-600')}
          >
            <Send size={16} />
          </button>
        </div>
        <div className={'text-center text-xs mt-2 ' + (theme === 'dark' ? 'text-gray-500' : 'text-gray-400')}>
          AI 可能会犯错，请核实重要信息
        </div>
      </form>
    </main>
  );
}
