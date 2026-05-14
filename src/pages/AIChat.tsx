import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Send, 
  Bot, 
  User, 
  Sparkles,
  Zap,
  Info,
  LifeBuoy,
  Mic,
  ShieldAlert,
  Loader2,
  Trash2
} from "lucide-react";
import { GoogleGenAI } from "@google/genai";
import ReactMarkdown from "react-markdown";
import { cn } from "@/src/lib/utils";

interface Message {
  role: "user" | "ai";
  content: string;
  id: string;
}

const SUGGESTED_PROMPTS = [
  "How to build an emergency kit?",
  "Signs of a flash flood",
  "Heatwave safety tips",
  "Wildfire evacuation checklist",
  "AI disaster prediction summary"
];

const EMERGENCY_PROTOCOLS = [
  { label: "Evacuation Aid", icon: Sparkles, desc: "Safe passage strategy", query: "Can you provide a standard evacuation strategy for urban areas during extreme climate events?" },
  { label: "Medical Intel", icon: LifeBuoy, desc: "Tactical first aid", query: "Give me tactical first aid instructions for common disaster injuries like smoke inhalation or fractures." },
  { label: "ML Foresight", icon: Zap, desc: "Predictive risk logic", query: "Explain how artificial intelligence and machine learning help in predicting and mitigating climate-related disaster risks." }
];

export default function AIChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: "ai", 
      content: "### Climora Intel Protocol Active\n\nI am your **AI Emergency Assistant**. My neural logic is tuned for disaster mitigation, survival strategies, and high-stakes risk assessment.\n\nHow should we neutralize current threats or optimize your preparedness today?", 
      id: "1" 
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current && messages.length > 0) {
      const lastMessage = messages[messages.length - 1];
      
      // We use a small timeout to let the DOM update with the new message
      setTimeout(() => {
        if (lastMessage.role === 'user') {
          scrollRef.current?.scrollTo({ 
            top: scrollRef.current.scrollHeight, 
            behavior: 'smooth' 
          });
        } else {
          // For AI messages, find the last message element and scroll to its top
          const messageElements = scrollRef.current?.querySelectorAll('.message-bubble');
          const lastElement = messageElements?.[messageElements.length - 1] as HTMLElement;
          
          if (lastElement) {
            scrollRef.current?.scrollTo({
              top: lastElement.offsetTop - 24, // 24px buffer for header/spacing
              behavior: 'smooth'
            });
          }
        }
      }, 100);
    }
  }, [messages]);

  const handleSend = async (overrideText?: string) => {
    const text = overrideText || input;
    if (!text.trim() || isLoading) return;

    const userMsg: Message = { role: "user", content: text, id: Date.now().toString() };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      const result = await ai.models.generateContent({ 
        model: "gemini-3-flash-preview",
        contents: text,
        config: {
          systemInstruction: "You are Climora AI, a specialized emergency response assistant. Provide high-utility, technical advice for climate disasters. Focus on safety, evacuation, and survival. Aesthetics: Professional, calm, futuristic. Use Markdown for clarity (headers, bolding, lists). Always provide a summary for complex instructions."
        }
      });

      const responseText = result.text;
      const aiMsg: Message = { 
        role: "ai", 
        content: responseText || "Communication trace severed. Re-establishing link...", 
        id: (Date.now() + 1).toString() 
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, { 
        role: "ai", 
        content: "### Neural Error Detected\n\nIntelligence mesh disrupted. If this is an immediate emergency, please activate **SOS Protocols** or contact local services.", 
        id: "error" 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    if (confirm("Initiate memory wipe? This will clear all tactical session data.")) {
      setMessages([{ 
        role: "ai", 
        content: "### Chat Log Cleared\nIntelligence node reset complete. Ready for new tactical queries.", 
        id: Date.now().toString() 
      }]);
    }
  };

  return (
    <div className="max-w-6xl mx-auto h-[calc(100vh-160px)] flex gap-6">
      {/* Sidebar - Context & Assets */}
      <div className="hidden lg:flex flex-col w-64 gap-4">
        <div className="bg-[#0D1929] border border-[#00F0FF]/20 rounded-2xl p-4 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#00F0FF]/10 flex items-center justify-center border border-[#00F0FF]/30">
              <ShieldAlert className="w-5 h-5 text-[#00F0FF]" />
            </div>
            <p className="text-[10px] font-black uppercase tracking-tighter text-white">Security Status</p>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center text-[10px] font-mono">
              <span className="text-white/40">USER_LEVEL</span>
              <span className="text-white font-bold">OPERATOR_04</span>
            </div>
            <div className="flex justify-between items-center text-[10px] font-mono">
              <span className="text-white/40">GEO_SYNC</span>
              <span className="text-green-500 font-bold">ACTIVE</span>
            </div>
            <div className="flex justify-between gap-2">
               {[1,2,3,4,5,6].map(i => <div key={i} className="flex-1 h-3 bg-[#00F0FF]/20 rounded-sm"></div>)}
            </div>
          </div>
        </div>

        <div className="flex-1 bg-[#0D1929] border border-white/5 rounded-2xl p-4 overflow-y-auto scrollbar-thin">
           <h4 className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-4">Suggested Operations</h4>
           <div className="space-y-2">
             {SUGGESTED_PROMPTS.map((prompt, i) => (
                <button 
                  key={i} 
                  onClick={() => handleSend(prompt)}
                  className="w-full text-left p-2.5 rounded-lg border border-white/5 bg-white/5 hover:bg-[#00F0FF]/10 hover:border-[#00F0FF]/30 transition-all group"
                >
                  <p className="text-[10px] text-white/60 group-hover:text-white transition-colors">{prompt}</p>
                </button>
             ))}
           </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col gap-6">
        <header className="flex items-center justify-between bg-[#0D1929] p-4 rounded-xl border border-[#00F0FF]/20 shadow-[0_0_30px_rgba(0,240,255,0.05)]">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-[#00F0FF]/10 flex items-center justify-center border border-[#00F0FF]/40">
              <Bot className="text-[#00F0FF] w-6 h-6" />
            </div>
            <div>
              <h2 className="text-white font-bold leading-none tracking-tighter italic uppercase text-lg">Intel Assistant</h2>
              <p className="text-[10px] text-white/40 font-mono mt-1 uppercase tracking-widest">EMERGENCY_AI_NODE_GAMMA :: V4.2</p>
            </div>
          </div>
          <div className="flex gap-2">
             <button 
               onClick={clearChat}
               className="p-2 rounded bg-white/5 border border-white/5 text-slate-500 hover:text-red-400 transition-colors cursor-pointer"
               title="Clear tactical session"
             >
                <Trash2 className="w-4 h-4" />
             </button>
             <div className="p-2 rounded bg-white/5 border border-white/5 text-slate-500 hover:text-[#00F0FF] transition-colors cursor-pointer">
                <Info className="w-4 h-4" />
             </div>
          </div>
        </header>

        <div className="flex-1 bg-[#0D1929]/50 rounded-2xl p-6 flex flex-col gap-4 overflow-hidden relative border border-[#00F0FF]/10">
           <div className="absolute inset-0 opacity-5 pointer-events-none">
              <div className="w-full h-full emergency-grid"></div>
           </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-8 pr-2 scrollbar-thin">
            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    "flex flex-col gap-2 max-w-[90%] message-bubble",
                    msg.role === 'user' ? "ml-auto items-end" : "items-start"
                  )}
                >
                  <div className={cn(
                    "flex items-center gap-2 mb-1",
                    msg.role === 'user' ? "flex-row-reverse" : "flex-row"
                  )}>
                    <div className={cn(
                      "w-6 h-6 rounded flex items-center justify-center border",
                      msg.role === 'ai' ? "bg-[#00F0FF]/10 border-[#00F0FF]/30 text-[#00F0FF]" : "bg-slate-800 border-white/10 text-slate-400"
                    )}>
                      {msg.role === 'ai' ? <Bot className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
                    </div>
                    <span className="text-[10px] text-white/20 uppercase font-black tracking-widest italic">
                      {msg.role === 'ai' ? 'Assistant Node' : 'Operator Log'}
                    </span>
                  </div>
                  
                  <div className={cn(
                    "p-5 rounded-2xl text-sm leading-relaxed prose prose-invert prose-blue max-w-full",
                    msg.role === 'ai' 
                      ? "bg-[#0A0F16]/90 border border-[#00F0FF]/10 text-[#E0E6ED] rounded-tl-none shadow-xl" 
                      : "bg-[#00F0FF] text-[#05070A] font-bold rounded-tr-none shadow-[0_0_20px_rgba(0,240,255,0.2)]"
                  )}>
                    {msg.role === 'ai' ? (
                      <div className="markdown-body">
                         <ReactMarkdown>{msg.content}</ReactMarkdown>
                      </div>
                    ) : (
                      msg.content
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {isLoading && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-start gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-[#00F0FF]/10 border border-[#00F0FF]/30 flex items-center justify-center text-[#00F0FF]">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[10px] text-white/20 uppercase font-black tracking-widest italic">Computing Response...</span>
                </div>
                <div className="p-4 rounded-2xl bg-[#0A0F16]/90 border border-[#00F0FF]/10 flex gap-2 items-center rounded-tl-none">
                   <div className="w-2 h-2 bg-[#00F0FF] rounded-full animate-bounce"></div>
                   <div className="w-2 h-2 bg-[#00F0FF] rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                   <div className="w-2 h-2 bg-[#00F0FF] rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                </div>
              </motion.div>
            )}
          </div>

          <div className="relative mt-2">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-3">
              <button className="text-white/20 hover:text-[#00F0FF] transition-colors"><Mic className="w-5 h-5" /></button>
            </div>
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Inject tactical query into neural grid..."
              className="w-full bg-[#0A0F16] border border-white/10 rounded-xl px-14 py-5 pr-16 text-white placeholder:text-white/20 focus:outline-none focus:border-[#00F0FF]/50 transition-all font-medium"
            />
            <button 
              onClick={() => handleSend()}
              disabled={!input.trim() || isLoading}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-12 h-12 rounded-lg bg-[#00F0FF] text-[#05070A] flex items-center justify-center hover:bg-white hover:scale-105 transition-all disabled:opacity-50"
            >
              {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Send className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <footer className="grid grid-cols-3 gap-4">
            {EMERGENCY_PROTOCOLS.map((action, i) => (
              <button 
                key={i} 
                onClick={() => handleSend(action.query)}
                className="bg-[#0D1929] p-4 rounded-xl border border-white/5 hover:border-[#00F0FF]/30 hover:bg-[#00F0FF]/5 transition-all text-left flex flex-col gap-1 group"
              >
                 <div className="text-[#00F0FF] mb-2 group-hover:scale-110 transition-transform">
                   <action.icon className="w-5 h-5" />
                 </div>
                 <p className="text-[10px] font-black text-white uppercase tracking-tighter italic">{action.label}</p>
                 <p className="text-[9px] text-white/40 uppercase tracking-widest font-mono">{action.desc}</p>
              </button>
            ))}
        </footer>
      </div>
    </div>
  );
}
