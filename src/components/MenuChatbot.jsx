import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, RotateCcw, ArrowUpRight, HelpCircle } from 'lucide-react';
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

export const MenuChatbot = ({ onSelectSection, onReplayTour }) => {
  const { language } = useLanguage();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isUncertain, setIsUncertain] = useState(false);
  const scrollRef = useRef(null);

  // Mascot mood:
  // 1. loading -> thinking pose (hand on chin)
  // 2. uncertain reply -> uncertain pose (scratching head)
  // 3. hovering -> playful waving motion on default pose
  // 4. idle -> subtle floating default pose
  const mascotMood = loading
    ? 'thinking'
    : isUncertain
      ? 'uncertain'
      : isHovered
        ? 'waving'
        : 'idle';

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
    setIsUncertain(false);
    setLoading(true);
    soundEngine.playToggle(true);

    let replyText = null;
    let actionSection = null;
    let uncertain = false;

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
          uncertain = Boolean(data.uncertain);
        }
      }
    } catch {
      // Seamless local fallback below
    }

    if (!replyText) {
      await new Promise((r) => setTimeout(r, 420));
      const local = getLocalFacundoReply(text, language);
      replyText = local.reply;
      actionSection = local.actionSection;
      uncertain = Boolean(local.uncertain);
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
    setIsUncertain(uncertain);
    setLoading(false);
    soundEngine.playHover(uncertain ? -1 : 2);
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

  const handleReset = () => {
    setMessages([]);
    setIsUncertain(false);
  };

  const hasChat = messages.length > 0;

  const avatarSrc =
    mascotMood === 'thinking'
      ? '/facu-pensando.png'
      : mascotMood === 'uncertain'
        ? '/facu-dudando.png'
        : '/facu-avatar-3d.png';

  return (
    <div
      data-tour="chat"
      onMouseEnter={() => {
        setIsHovered(true);
        if (isUncertain) setIsUncertain(false);
      }}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full max-w-[390px] mx-auto mt-6 rounded-2xl bg-[#0A0C12]/85 border border-white/[0.08] backdrop-blur-md transition-colors hover:border-white/[0.14]"
    >
      {/* Minimal Header with Reactive 3D Transparent Mascot */}
      <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/[0.06]">
        <div className="flex items-center gap-3 min-w-0">
          <div className="relative -mt-5 -mb-1 w-14 h-14 shrink-0 select-none pointer-events-none">
            <AnimatePresence mode="wait">
              <motion.div
                key={mascotMood === 'waving' ? 'waving' : avatarSrc}
                initial={{ opacity: 0, scale: 0.88 }}
                animate={
                  mascotMood === 'thinking'
                    ? { opacity: 1, scale: 1, y: [0, -2, 0], rotate: [-3, 3, -3] }
                    : mascotMood === 'uncertain'
                      ? { opacity: 1, scale: 1, rotate: [0, -5, 4, 0] }
                      : mascotMood === 'waving'
                        ? { opacity: 1, scale: 1.07, y: [0, -3, 0], rotate: [0, 7, -5, 6, 0] }
                        : { opacity: 1, scale: 1, y: [0, -2, 0] }
                }
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{
                  opacity: { duration: 0.16 },
                  scale: { duration: 0.2 },
                  y: { duration: mascotMood === 'waving' ? 0.9 : 2.8, repeat: Infinity, ease: 'easeInOut' },
                  rotate: {
                    duration: mascotMood === 'waving' ? 0.9 : mascotMood === 'thinking' ? 1.5 : 2.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                }}
                className="w-full h-full flex items-center justify-center"
              >
                <img
                  src={avatarSrc}
                  alt="Mini Facu"
                  className="w-full h-full object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.65)]"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="min-w-0">
            <span className="text-xs text-[#F4F4F2] font-medium block truncate">
              {mascotMood === 'thinking'
                ? language === 'es'
                  ? 'Pensando...'
                  : 'Thinking...'
                : mascotMood === 'uncertain'
                  ? language === 'es'
                    ? 'Mmm, de eso no sé...'
                    : 'Hmm, not sure on that...'
                  : language === 'es'
                    ? 'Preguntame lo que quieras'
                    : 'Ask me anything'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {onReplayTour && (
            <button
              type="button"
              onClick={onReplayTour}
              title={language === 'es' ? 'Ver recorrido rápido' : 'Replay quick tour'}
              className="text-[#6B7280] hover:text-[#B8FF3C] transition-colors cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5" />
            </button>
          )}
          {hasChat && (
            <button
              type="button"
              onClick={handleReset}
              title={language === 'es' ? 'Limpiar chat' : 'Clear chat'}
              className="text-[#6B7280] hover:text-[#F4F4F2] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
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
