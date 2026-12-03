import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Bot, 
  X, 
  Send, 
  Sparkles, 
  Lock, 
  Trash2, 
  Check, 
  Copy, 
  ShieldAlert, 
  BookOpen, 
  Sliders, 
  Database,
  ChevronDown
} from "lucide-react";
import { useSubscription, type SubscriptionTier } from "@/utils/subscriptionStore";
import { 
  queryAIChatbot, 
  type PersonalizationLevel, 
  type AIResponse 
} from "@/data/chatbotDatabase";

interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
  citation?: string;
  safeguardTriggered?: string;
  practiceQuiz?: AIResponse["practiceQuiz"];
  recommendedLessons?: AIResponse["recommendedLessons"];
  selectedQuizOption?: number;
}

const INITIAL_WELCOME_MESSAGE: ChatMessage = {
  id: "welcome-1",
  sender: "ai",
  text: "Hi! I'm your Investor Lab AI assistant. Ask me anything about investing, businesses, startups or famous investors.",
  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  citation: "Investor Lab AI Core Assistant"
};

const PROMPT_CHIPS = [
  "Explain P/E ratio",
  "Rakesh Jhunjhunwala Titan strategy",
  "Generate a practice question",
  "What is Equity Dilution?",
  "Cash flow vs Net Profit"
];

const PERSONALIZATION_LEVELS: PersonalizationLevel[] = [
  "Absolute Beginner",
  "Beginner",
  "Intermediate",
  "Advanced"
];

export default function AIChatbotFloating() {
  const { tier, permissions, setTier } = useSubscription();
  const [isOpen, setIsOpen] = useState(false);
  const [userLevel, setUserLevel] = useState<PersonalizationLevel>("Beginner");
  const [inputQuery, setInputQuery] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showTierSelector, setShowTierSelector] = useState(false);
  const [showLevelSelector, setShowLevelSelector] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("investor_lab_chat_history");
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {
          return [INITIAL_WELCOME_MESSAGE];
        }
      }
    }
    return [INITIAL_WELCOME_MESSAGE];
  });

  const chatEndRef = useRef<HTMLDivElement>(null);
  const messageCounter = useRef(0);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("investor_lab_chat_history", JSON.stringify(messages));
    }
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [isOpen, messages, isTyping]);

  const handleSendQuery = (textToSend?: string) => {
    const query = (textToSend || inputQuery).trim();
    if (!query) return;

    if (!permissions.hasAccess) {
      return;
    }

    messageCounter.current += 1;
    const currentId = `user-msg-${messageCounter.current}-${messages.length}`;
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: ChatMessage = {
      id: currentId,
      sender: "user",
      text: query,
      timestamp: timeStr
    };

    setMessages(prev => [...prev, userMsg]);
    setInputQuery("");
    setIsTyping(true);

    // Simulate database lookup delay
    setTimeout(() => {
      const response = queryAIChatbot({
        query,
        userLevel,
      });

      messageCounter.current += 1;
      const aiMsg: ChatMessage = {
        id: `ai-msg-${messageCounter.current}-${messages.length + 1}`,
        sender: "ai",
        text: response.message,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        citation: response.citation,
        safeguardTriggered: response.safeguardTriggered,
        practiceQuiz: response.practiceQuiz,
        recommendedLessons: response.recommendedLessons
      };

      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 600);
  };

  const handleClearHistory = () => {
    setMessages([INITIAL_WELCOME_MESSAGE]);
  };

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSelectQuizOption = (msgId: string, optionIdx: number) => {
    setMessages(prev => prev.map(m => {
      if (m.id === msgId) {
        return { ...m, selectedQuizOption: optionIdx };
      }
      return m;
    }));
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Floating Chat Trigger Button */}
      <motion.button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="group relative flex items-center gap-2.5 rounded-full bg-deep px-4 py-3 text-deep-foreground shadow-2xl ring-1 ring-white/20 transition-all hover:bg-deep/90 hover:ring-accent"
        aria-label="Open AI Assistant Chat"
      >
        <div className="relative flex items-center justify-center">
          <Sparkles className="size-5 text-accent animate-pulse" />
          <span className="absolute -top-1 -right-1 flex size-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex size-2.5 rounded-full bg-accent" />
          </span>
        </div>
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
          AI Assistant
        </span>
        {tier === "Starter" && (
          <span className="flex items-center gap-1 rounded-full bg-destructive/20 px-2 py-0.5 text-[10px] font-mono text-destructive">
            <Lock className="size-3" /> Locked
          </span>
        )}
      </motion.button>

      {/* Main Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="absolute bottom-16 right-0 z-50 flex h-[38rem] max-h-[85vh] w-[92vw] max-w-[26rem] sm:max-w-[28rem] flex-col overflow-hidden rounded-[var(--radius-card)] border border-border bg-background shadow-2xl backdrop-blur-xl"
          >
            {/* Header */}
            <div className="relative flex flex-col border-b border-border bg-deep text-deep-foreground p-3.5 gap-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="flex size-9 items-center justify-center rounded-xl bg-accent/20 border border-accent/40 text-accent">
                    <Bot className="size-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold tracking-tight leading-none text-white">
                      Investor Lab AI
                    </h3>
                    <div className="mt-1 flex items-center gap-1.5 font-mono text-[10px] text-accent">
                      <Database className="size-3" />
                      <span>Verified Knowledge Base</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleClearHistory}
                    title="Clear Chat History"
                    className="flex size-7 items-center justify-center rounded-lg hover:bg-white/10 text-muted-foreground hover:text-white transition-colors"
                  >
                    <Trash2 className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="flex size-7 items-center justify-center rounded-lg hover:bg-white/10 text-muted-foreground hover:text-white transition-colors"
                  >
                    <X className="size-4" />
                  </button>
                </div>
              </div>

              {/* Controls Bar: Subscription Tier & Personalization Level */}
              <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-2 font-mono text-[11px]">
                {/* Tier Indicator / Switcher */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setShowTierSelector(!showTierSelector)}
                    className="flex items-center gap-1.5 rounded-md bg-white/10 px-2 py-1 text-white hover:bg-white/20 transition-colors"
                  >
                    <span>Plan:</span>
                    <span className={`font-bold ${tier === "Starter" ? "text-destructive" : tier === "Pro" ? "text-accent" : "text-emerald-400"}`}>
                      {tier}
                    </span>
                    <ChevronDown className="size-3 text-muted-foreground" />
                  </button>

                  <AnimatePresence>
                    {showTierSelector && (
                      <motion.div
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="absolute left-0 top-full mt-1 z-50 w-44 rounded-lg border border-border bg-deep p-1 shadow-xl text-xs text-white"
                      >
                        <div className="px-2 py-1 font-mono text-[10px] text-muted-foreground uppercase">
                          Select Plan (Simulator)
                        </div>
                        {(["Starter", "Pro", "Elite"] as SubscriptionTier[]).map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => {
                              setTier(t);
                              setShowTierSelector(false);
                            }}
                            className={`flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left transition-colors ${
                              tier === t ? "bg-accent/20 text-accent font-semibold" : "hover:bg-white/10"
                            }`}
                          >
                            <span>{t}</span>
                            <span className="text-[10px] opacity-75">
                              {t === "Starter" ? "No AI" : t === "Pro" ? "Educational" : "Unlimited"}
                            </span>
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Level Selector */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setShowLevelSelector(!showLevelSelector)}
                    className="flex items-center gap-1.5 rounded-md bg-accent/20 px-2 py-1 text-accent hover:bg-accent/30 transition-colors"
                  >
                    <Sliders className="size-3" />
                    <span>{userLevel}</span>
                    <ChevronDown className="size-3" />
                  </button>

                  <AnimatePresence>
                    {showLevelSelector && (
                      <motion.div
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="absolute right-0 top-full mt-1 z-50 w-40 rounded-lg border border-border bg-deep p-1 shadow-xl text-xs text-white"
                      >
                        <div className="px-2 py-1 font-mono text-[10px] text-muted-foreground uppercase">
                          Personalization
                        </div>
                        {PERSONALIZATION_LEVELS.map((lvl) => (
                          <button
                            key={lvl}
                            type="button"
                            onClick={() => {
                              setUserLevel(lvl);
                              setShowLevelSelector(false);
                            }}
                            className={`flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left transition-colors ${
                              userLevel === lvl ? "bg-accent/20 text-accent font-semibold" : "hover:bg-white/10"
                            }`}
                          >
                            <span>{lvl}</span>
                            {userLevel === lvl && <Check className="size-3" />}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Content Body: Starter Gate vs Chat Interface */}
            {tier === "Starter" ? (
              <div className="flex flex-1 flex-col items-center justify-center p-6 text-center bg-card/40">
                <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive border border-destructive/20">
                  <Lock className="size-7" />
                </div>
                <h4 className="text-lg font-bold text-foreground">
                  AI Chatbot Restricted
                </h4>
                <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                  Your current plan (**Starter ₹299**) provides access to foundational pitch simulations and historical decision reveals.
                  AI educational assistance requires a **Pro** or **Elite** subscription.
                </p>

                <div className="mt-4 w-full rounded-xl border border-border bg-background p-3 text-left font-mono text-xs space-y-2">
                  <div className="flex justify-between border-b border-border pb-1 text-muted-foreground text-[10px] uppercase">
                    <span>Feature</span>
                    <span>Pro (₹699)</span>
                  </div>
                  <div className="flex justify-between text-[11px]">
                    <span>AI Assistant Access</span>
                    <span className="text-emerald-500 font-bold">Included</span>
                  </div>
                  <div className="flex justify-between text-[11px]">
                    <span>Financial Terms & Valuation</span>
                    <span className="text-emerald-500 font-bold">Included</span>
                  </div>
                  <div className="flex justify-between text-[11px]">
                    <span>Practice Quiz Generator</span>
                    <span className="text-emerald-500 font-bold">Elite (₹1099)</span>
                  </div>
                </div>

                <div className="mt-5 flex flex-col gap-2 w-full">
                  <button
                    type="button"
                    onClick={() => setTier("Pro")}
                    className="btn-primary w-full py-2.5 text-xs font-mono uppercase tracking-wider"
                  >
                    Switch to Pro Plan (Test Mode)
                  </button>
                  <button
                    type="button"
                    onClick={() => setTier("Elite")}
                    className="btn-secondary w-full py-2 text-xs font-mono uppercase tracking-wider"
                  >
                    Switch to Elite Plan
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Chat Message History */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
                    >
                      <div
                        className={`group relative max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm ${
                          msg.sender === "user"
                            ? "bg-primary text-primary-foreground rounded-tr-none"
                            : "bg-card border border-border text-foreground rounded-tl-none"
                        }`}
                      >
                        {/* Safeguard Alert Header */}
                        {msg.safeguardTriggered && (
                          <div className="mb-2 flex items-center gap-1.5 rounded-lg bg-destructive/10 px-2.5 py-1 text-[11px] font-mono text-destructive">
                            <ShieldAlert className="size-3.5 shrink-0" />
                            <span>Safety Guard Active</span>
                          </div>
                        )}

                        {/* Message Content */}
                        <div className="whitespace-pre-wrap font-sans">
                          {msg.text}
                        </div>

                        {/* Citation Badge */}
                        {msg.citation && (
                          <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-border/50 pt-1.5 font-mono text-[10px] text-muted-foreground">
                            <span className="flex items-center gap-1 truncate">
                              <BookOpen className="size-3 text-accent" />
                              <span className="truncate">{msg.citation}</span>
                            </span>
                            <button
                              type="button"
                              onClick={() => handleCopyText(msg.id, msg.text)}
                              className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-foreground"
                            >
                              {copiedId === msg.id ? <Check className="size-3 text-emerald-500" /> : <Copy className="size-3" />}
                            </button>
                          </div>
                        )}

                        {/* Practice Quiz Widget */}
                        {msg.practiceQuiz && (
                          <div className="mt-3 rounded-xl border border-accent/30 bg-accent/10 p-3 font-sans text-xs space-y-2">
                            <p className="font-semibold text-foreground">
                              {msg.practiceQuiz.question}
                            </p>
                            <div className="space-y-1.5">
                              {msg.practiceQuiz.options.map((opt, oIdx) => {
                                const isSelected = msg.selectedQuizOption === oIdx;
                                const isCorrect = oIdx === msg.practiceQuiz?.correctIndex;
                                return (
                                  <button
                                    key={opt}
                                    type="button"
                                    onClick={() => handleSelectQuizOption(msg.id, oIdx)}
                                    className={`w-full rounded-lg px-2.5 py-1.5 text-left text-[11px] transition-colors border ${
                                      isSelected
                                        ? isCorrect
                                          ? "border-emerald-500 bg-emerald-500/10 text-emerald-600 font-semibold"
                                          : "border-destructive bg-destructive/10 text-destructive"
                                        : "border-border/60 bg-background/50 hover:bg-accent/20"
                                    }`}
                                  >
                                    {opt}
                                  </button>
                                );
                              })}
                            </div>
                            {msg.selectedQuizOption !== undefined && (
                              <p className="mt-2 text-[11px] text-muted-foreground border-t border-accent/20 pt-1.5">
                                💡 **Explanation:** {msg.practiceQuiz.explanation}
                              </p>
                            )}
                          </div>
                        )}

                        {/* Recommended Lessons */}
                        {msg.recommendedLessons && msg.recommendedLessons.length > 0 && (
                          <div className="mt-3 border-t border-border/50 pt-2">
                            <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider mb-1">
                              Recommended Lessons
                            </p>
                            <div className="flex flex-col gap-1">
                              {msg.recommendedLessons.map(les => (
                                <div key={les.title} className="rounded-lg bg-background/70 border border-border px-2.5 py-1.5 text-[11px]">
                                  <span className="font-semibold text-accent">{les.title}</span> — {les.description}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                      <span className="mt-1 px-1 font-mono text-[9px] text-muted-foreground">
                        {msg.timestamp}
                      </span>
                    </div>
                  ))}

                  {/* Typing Indicator */}
                  {isTyping && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <div className="flex size-7 items-center justify-center rounded-lg bg-card border border-border text-accent">
                        <Bot className="size-4 animate-spin" />
                      </div>
                      <div className="flex items-center gap-1 rounded-full bg-card px-3 py-1.5 border border-border">
                        <span className="size-1.5 animate-bounce rounded-full bg-accent" />
                        <span className="size-1.5 animate-bounce rounded-full bg-accent [animation-delay:0.2s]" />
                        <span className="size-1.5 animate-bounce rounded-full bg-accent [animation-delay:0.4s]" />
                      </div>
                    </div>
                  )}

                  <div ref={chatEndRef} />
                </div>

                {/* Quick Suggestion Chips */}
                <div className="flex items-center gap-1.5 overflow-x-auto px-3 py-2 border-t border-border bg-card/30 text-[11px] no-scrollbar">
                  {PROMPT_CHIPS.map(chip => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => handleSendQuery(chip)}
                      className="whitespace-nowrap rounded-full border border-border bg-background px-2.5 py-1 font-mono text-muted-foreground hover:border-accent hover:text-accent transition-colors"
                    >
                      {chip}
                    </button>
                  ))}
                </div>

                {/* Input Controls */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendQuery();
                  }}
                  className="flex items-center gap-2 border-t border-border bg-background p-3"
                >
                  <input
                    type="text"
                    value={inputQuery}
                    onChange={(e) => setInputQuery(e.target.value)}
                    placeholder={`Ask AI (${userLevel} level)...`}
                    className="flex-1 rounded-lg border border-border bg-card px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={!inputQuery.trim() || isTyping}
                    className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground disabled:opacity-50 hover:bg-primary/90 transition-colors"
                  >
                    <Send className="size-4" />
                  </button>
                </form>

                {/* Disclaimer */}
                <div className="bg-deep px-3 py-1 text-center font-mono text-[9px] text-muted-foreground border-t border-white/10">
                  Investor Lab AI is for educational simulations only. Not financial advice.
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
