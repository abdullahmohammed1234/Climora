import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  MessageSquare, 
  X, 
  Send, 
  Mic, 
  Bot, 
  User, 
  Sparkles, 
  Zap, 
  ShieldCheck, 
  MapPin, 
  AlertTriangle,
  Loader2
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
  "What is the nearest emergency shelter?",
  "How to prepare for a hurricane?",
  "First aid for severe burns",
  "Evacuation routes for high-risk zones",
  "Explain flood risks in urban areas"
];

const EMERGENCY_ACTIONS = [
  { icon: ShieldCheck, label: "First Aid", query: "Show me immediate first aid protocols for common injuries." },
  { icon: MapPin, label: "Shelters", query: "Where can I find emergency shelters and how to reach them?" },
  { icon: AlertTriangle, label: "Evac Info", query: "What are the standard evacuation instructions for climate disasters?" }
];

export default function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: "ai", 
      content: "Hello, I am Climora's AI Emergency Assistant. I am here to provide disaster guidance, first aid support, and evacuation advice. How can I help you stay safe today?", 
      id: "1" 
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  // Initialize Speech Recognition
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        setIsListening(false);
        handleSend(transcript);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error("Speech recognition error:", event.error);
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, []);

  const speak = (text: string) => {
    if (!window.speechSynthesis) return;
    
    // Stop any current speech
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    // Clean markdown for better TTS
    const cleanText = text.replace(/[*#_\[\]\(\)]/g, '');
    utterance.text = cleanText;
    
    window.speechSynthesis.speak(utterance);
  };

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      if (!recognitionRef.current) {
        alert("Speech recognition is not supported in this browser.");
        return;
      }
      setIsListening(true);
      recognitionRef.current.start();
    }
  };

  const toggleSpeaking = () => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      const lastAiMessage = [...messages].reverse().find(m => m.role === 'ai');
      if (lastAiMessage) {
        speak(lastAiMessage.content);
      }
    }
  };

  useEffect(() => {
    if (scrollRef.current && messages.length > 0) {
      const lastMessage = messages[messages.length - 1];
      
      setTimeout(() => {
        if (lastMessage.role === 'user') {
          scrollRef.current?.scrollTo({ 
            top: scrollRef.current.scrollHeight, 
            behavior: 'smooth' 
          });
        } else if (isOpen) {
          const messageElements = scrollRef.current?.querySelectorAll('.chatbot-msg');
          const lastElement = messageElements?.[messageElements.length - 1] as HTMLElement;
          
          if (lastElement) {
            scrollRef.current?.scrollTo({
              top: lastElement.offsetTop - 12,
              behavior: 'smooth'
            });
          }
        }
      }, 100);
    }
  }, [messages, isOpen]);

  const handleSend = async (text: string) => {
    const query = text || input;
    if (!query.trim() || isLoading) return;

    const userMsg: Message = { role: "user", content: query, id: Date.now().toString() };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      
      const result = await ai.models.generateContent({ 
        model: "gemini-3-flash-preview",
        contents: query,
        config: {
          systemInstruction: `You are Climora AI, a specialized emergency response assistant. 
          Your goal is to save lives by providing clear, concise, and accurate disaster guidance.
          
          Capabilities:
          - Disaster guidance (Floods, Hurricanes, Fires, etc.)
          - Emergency preparation (Kits, plans)
          - Evacuation instructions (Generic but safety-first)
          - Shelter recommendations (How to find them via official channels)
          - First aid support (Step-by-step instructions)
          - Risk explanation (Scientific but accessible)
          
          Style: Professional, calm, futuristic, and highly informative. Use markdown for lists and bold text. 
          Always include a summary for long responses. If someone is in immediate life-threatening danger, tell them to call local emergency services immediately.`
        }
      });

      const responseText = result.text;

      const aiMsg: Message = { 
        role: "ai", 
        content: responseText || "I encountered a communication error with my intelligence grid. Please stay tuned to local emergency radio.", 
        id: (Date.now() + 1).toString() 
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, { 
        role: "ai", 
        content: "My neural link is momentarily disrupted. If this is an emergency, please use the SOS feature or call emergency services.", 
        id: "error" 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="w-[380px] h-[600px] mb-4 bg-[#070B11]/95 backdrop-blur-xl border border-[#00F0FF]/20 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="p-4 bg-[#0D1929] border-b border-[#00F0FF]/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#00F0FF]/10 flex items-center justify-center border border-[#00F0FF]/30">
                  <Bot className="w-5 h-5 text-[#00F0FF]" />
                </div>
                <div>
                  <h3 className="text-white text-sm font-black uppercase tracking-tighter italic">Climora Intel</h3>
                  <div className="flex items-center gap-1.5">
                    <div className={cn("w-1.5 h-1.5 rounded-full animate-pulse", isListening ? "bg-red-500" : "bg-green-500")}></div>
                    <span className="text-[8px] text-[#00F0FF]/60 font-mono tracking-widest uppercase">
                      {isListening ? "Listening..." : isSpeaking ? "Transmitting..." : "System Nominal"}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button 
                  onClick={toggleSpeaking}
                  className={cn("p-2 transition-colors rounded-lg", isSpeaking ? "text-[#00F0FF] bg-[#00F0FF]/10" : "text-white/40 hover:text-white")}
                  title={isSpeaking ? "Stop Speaking" : "Read Aloud"}
                >
                  <Zap className={cn("w-4 h-4", isSpeaking && "animate-pulse")} />
                </button>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-white/40 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Emergency Quick Actions */}
            <div className="px-4 py-2 bg-[#00F0FF]/5 flex gap-2 border-b border-[#00F0FF]/10">
              {EMERGENCY_ACTIONS.map((action, i) => (
                <button 
                  key={i}
                  onClick={() => handleSend(action.query)}
                  className="flex-1 py-1.5 px-2 rounded-md bg-[#0A0F16] border border-[#00F0FF]/20 flex items-center justify-center gap-2 hover:bg-[#00F0FF]/10 transition-colors group"
                >
                  <action.icon className="w-3 h-3 text-[#00F0FF]" />
                  <span className="text-[10px] font-bold text-white uppercase tracking-tight">{action.label}</span>
                </button>
              ))}
            </div>

            {/* Chat Messages */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin"
            >
              <AnimatePresence initial={false}>
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, x: msg.role === 'user' ? 10 : -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={cn(
                      "flex flex-col gap-1 max-w-[85%] chatbot-msg",
                      msg.role === 'user' ? "ml-auto items-end" : "items-start"
                    )}
                  >
                    <div className={cn(
                      "flex items-center gap-2 mb-1",
                      msg.role === 'user' ? "flex-row-reverse" : "flex-row"
                    )}>
                      <div className={cn(
                        "w-5 h-5 rounded flex items-center justify-center border",
                        msg.role === 'ai' ? "bg-[#00F0FF]/10 border-[#00F0FF]/20 text-[#00F0FF]" : "bg-slate-800 border-white/10 text-slate-400"
                      )}>
                        {msg.role === 'ai' ? <Bot className="w-3 h-3" /> : <User className="w-3 h-3" />}
                      </div>
                      <span className="text-[8px] text-white/20 uppercase font-bold tracking-widest">
                        {msg.role === 'ai' ? 'Assistant' : 'Personal Node'}
                      </span>
                    </div>
                    
                    <div className={cn(
                      "p-3 rounded-2xl text-xs leading-relaxed prose prose-invert prose-xs",
                      msg.role === 'ai' 
                        ? "bg-[#0A0F16] border border-white/5 text-[#E0E6ED] rounded-tl-none" 
                        : "bg-[#00F0FF] text-[#05070A] font-bold rounded-tr-none"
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
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-start gap-1">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-5 h-5 rounded bg-[#00F0FF]/10 border border-[#00F0FF]/20 flex items-center justify-center text-[#00F0FF]">
                      <Bot className="w-3 h-3" />
                    </div>
                  </div>
                  <div className="p-3 rounded-2xl bg-[#0A0F16] border border-white/5 flex gap-1.5 items-center rounded-tl-none">
                     <div className="w-1 h-1 bg-[#00F0FF] rounded-full animate-bounce [animation-duration:0.6s]"></div>
                     <div className="w-1 h-1 bg-[#00F0FF] rounded-full animate-bounce [animation-duration:0.6s] [animation-delay:0.2s]"></div>
                     <div className="w-1 h-1 bg-[#00F0FF] rounded-full animate-bounce [animation-duration:0.6s] [animation-delay:0.4s]"></div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Suggested Prompts */}
            {messages.length < 3 && !isLoading && (
              <div className="p-4 flex flex-wrap gap-2">
                {SUGGESTED_PROMPTS.map((prompt, i) => (
                  <button 
                    key={i}
                    onClick={() => handleSend(prompt)}
                    className="text-[9px] py-1.5 px-3 rounded-full bg-white/5 border border-white/10 text-white/60 hover:text-[#00F0FF] hover:border-[#00F0FF]/30 hover:bg-[#00F0FF]/5 transition-all"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {/* Input Area */}
            <div className="p-4 bg-[#0D1929] border-t border-[#00F0FF]/10">
              <div className="relative group">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend("")}
                  placeholder="Ask for safety protocols..."
                  className="w-full bg-[#0A0F16] border border-white/10 rounded-2xl px-5 py-3.5 pr-24 text-xs text-white placeholder:text-white/20 focus:outline-none focus:border-[#00F0FF]/50 focus:ring-1 focus:ring-[#00F0FF]/20 transition-all"
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                  <button 
                    onClick={toggleListening}
                    className={cn("p-1.5 transition-colors", isListening ? "text-red-500 animate-pulse" : "text-white/30 hover:text-[#00F0FF]")}
                    title={isListening ? "Stop Listening" : "Voice Input"}
                  >
                    <Mic className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleSend("")}
                    disabled={!input.trim() || isLoading}
                    className="p-2 rounded-xl bg-[#00F0FF] text-[#05070A] hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100"
                  >
                    {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <p className="mt-2 text-center text-[8px] text-white/20 uppercase tracking-[0.2em]">
                AI Assistant focused on risk mitigation
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-500 group relative",
          isOpen 
            ? "bg-[#0D1929] border border-[#00F0FF]/40 rotate-90" 
            : "bg-[#00F0FF] text-[#05070A] hover:scale-110 active:scale-95"
        )}
      >
        <div className="absolute inset-0 rounded-full animate-ping bg-[#00F0FF] opacity-20 group-hover:opacity-40"></div>
        {isOpen ? (
          <X className="w-7 h-7 text-[#00F0FF]" />
        ) : (
          <div className="relative">
            <MessageSquare className="w-7 h-7" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-[#00F0FF]"></div>
          </div>
        )}
      </button>
    </div>
  );
}
