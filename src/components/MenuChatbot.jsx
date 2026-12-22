import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, RotateCcw, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getLocalFacundoReply } from '../lib/facundoBrain';
import { soundEngine } from '../lib/soundEngine';

const QUICK_PROMPTS = {
  es: ['¿En qué laburás?', '¿Qué stack usás?', 'Tirame un dato random'],
  en: ['Current role?', 'Your stack?', 'Random fun fact'],
};

const SECTION_LABELS = {
  es: {
    experience: 'Ver Experiencia',
    projects: 'Ver Proyectos',
    skills: 'Ver Tecnologías',
    about: 'Ver Sobre mí',
    credentials: 'Ver Certificados',
    contact: 'Ir a Contacto',
  },
  en: {
    experience: 'View Experience',
    projects: 'View Projects',
    skills: 'View Tech',
    about: 'View About',
    credentials: 'View Certificates',
    contact: 'Go to Contact',
  },
};

export const MenuChatbot = ({ onSelectSection }) => {
  const { language } = useLanguage();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const sendMessage = async (rawText) => {
    const text = rawText.trim();
    if (!text || loading) return;

    const userMsg = { id: Date.now(), role: 'user', content: text };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);
    soundEngine.playToggle(true);

    let replyText = null;
    let actionSection = null;

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language,
          messages: nextHistory.slice(-8).map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data?.reply && !data.fallback) {
          replyText = data.reply;
        }
      }
    } catch {
      // Seamless local fallback below
    }

    if (!replyText) {
      // Natural brief pause so local response feels conversational
      await new Promise((r) => setTimeout(r, 260));
      const local = getLocalFacundoReply(text, language);
      replyText = local.reply;
      actionSection = local.actionSection;
    }

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now() + 1,
        role: 'assistant',
        content: replyText,
        actionSection,
      },
    ]);
    setLoading(false);
    soundEngine.playHover(2);
  };

  const handleKeyDown = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Backspace' || e.key === 'Delete') {
      soundEngine.playKey('backspace');
    } else if (e.key === ' ') {
      soundEngine.playKey('space');
    } else if (e.key.length === 1) {
      soundEngine.playKey('char');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const hasChat = messages.length > 0;

  return (
    <div className="w-full max-w-[390px] mx-auto mt-5 rounded-2xl bg-[#0A0C12]/80 border border-white/[0.07] overflow-hidden backdrop-blur-md">
      {/* Minimal Header */}
      <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-white/[0.06]">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-5 h-5 rounded-full overflow-hidden border border-[#B8FF3C]/50 shrink-0">
            <img
              src="/fotoPerfil1.jpeg"
              alt="Facu"
              className="w-full h-full object-cover object-[50%_38%] scale-[1.15]"
            />
          </div>
          <span className="text-xs text-[#E2E6F0] font-medium truncate">
            {language === 'es' ? 'Preguntame lo que quieras' : 'Ask me anything'}
          </span>
        </div>

        {hasChat && (
          <button
            type="button"
            onClick={() => setMessages([])}
            title={language === 'es' ? 'Limpiar chat' : 'Clear chat'}
            className="text-[#6B7280] hover:text-[#F4F4F2] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Expandable Conversation Area */}
      <AnimatePresence initial={false}>
        {hasChat ? (
          <motion.div
            key="messages"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div
              ref={scrollRef}
              className="max-h-44 overflow-y-auto px-3.5 py-3 space-y-2.5 text-xs leading-relaxed"
            >
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={msg.role === 'user' ? 'flex justify-end' : 'flex flex-col items-start gap-1.5'}
                >
                  <div
                    className={
                      msg.role === 'user'
                        ? 'max-w-[85%] px-3 py-1.5 rounded-2xl rounded-br-sm bg-[#B8FF3C]/14 border border-[#B8FF3C]/30 text-[#F4F4F2]'
                        : 'max-w-[92%] text-[#C7CCD8]'
                    }
                  >
                    {msg.content}
                  </div>

                  {msg.actionSection && onSelectSection && (
                    <button
                      type="button"
                      onClick={() => onSelectSection(msg.actionSection)}
                      className="inline-flex items-center gap-1 font-mono text-[10px] text-[#B8FF3C] hover:underline underline-offset-4 cursor-pointer"
                    >
                      <span>{SECTION_LABELS[language][msg.actionSection]}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  )}
                </motion.div>
              ))}

              {loading && (
                <div className="flex items-center gap-1 py-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B8FF3C]/70 animate-bounce [animation-delay:-0.2s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B8FF3C]/70 animate-bounce [animation-delay:-0.1s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B8FF3C]/70 animate-bounce" />
                </div>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="suggestions"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="px-3.5 pt-2.5 pb-1 flex flex-wrap gap-1.5"
          >
            {QUICK_PROMPTS[language].map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendMessage(prompt)}
                className="px-2.5 py-1 rounded-full bg-white/[0.03] border border-white/[0.07] text-[11px] text-[#8F95A5] hover:text-[#B8FF3C] hover:border-[#B8FF3C]/40 transition-colors cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Clean Input Bar */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 px-3 py-2 border-t border-white/[0.05] mt-1.5"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={
            language === 'es'
              ? 'Escribime como si fuera yo...'
              : 'Ask me like I am here...'
          }
          maxLength={240}
          className="w-full bg-transparent text-xs text-[#F4F4F2] placeholder:text-[#5E6576] focus:outline-none py-1"
        />
        <button
          type="submit"
          disabled={!input.trim() || loading}
          aria-label="Send"
          className="w-6 h-6 rounded-full bg-[#B8FF3C] text-[#07080B] flex items-center justify-center shrink-0 disabled:opacity-25 hover:scale-105 transition-all cursor-pointer"
        >
          <ArrowUp className="w-3.5 h-3.5 stroke-[2.5]" />
        </button>
      </form>
    </div>
  );
};
