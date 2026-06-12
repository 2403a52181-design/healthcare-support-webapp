import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Bot, User, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { faqData } from "@/data/faqData";

type Message = {
  id: string;
  role: "user" | "bot";
  content: string;
  timestamp: Date;
};

const SUGGESTED_QUESTIONS = [
  "How can I request medical support?",
  "How can I volunteer?",
  "What documents are required?",
  "How do I contact support?",
];

export default function FAQ() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('jarurat_chat_history');
      if (stored) {
        const parsed = JSON.parse(stored);
        setMessages(parsed.map((msg: any) => ({
          ...msg,
          timestamp: new Date(msg.timestamp)
        })));
      } else {
        setMessages([{
          id: "welcome",
          role: "bot",
          content: "Hello! I'm Jarurat AI. I can help you with information about requesting medical support, volunteering, required documents, or contacting us. How can I help you today?",
          timestamp: new Date(),
        }]);
      }
    } catch (e) {
      console.error("Failed to load chat history", e);
    }
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem('jarurat_chat_history', JSON.stringify(messages));
    }
  }, [messages]);

  const handleClearChat = () => {
    const defaultWelcome: Message = {
      id: "welcome",
      role: "bot",
      content: "Hello! I'm Jarurat AI. I can help you with information about requesting medical support, volunteering, required documents, or contacting us. How can I help you today?",
      timestamp: new Date(),
    };
    setMessages([defaultWelcome]);
    localStorage.removeItem('jarurat_chat_history');
  };

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      const scrollElement = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollElement) {
        scrollElement.scrollTop = scrollElement.scrollHeight;
      }
    }
  }, [messages, isTyping]);

  const handleSend = (text: string = inputValue) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: text,
      timestamp: new Date(),
    };
    
    setMessages(prev => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    // Process bot response after a brief delay for realism
    setTimeout(() => {
      const botResponse = findAnswer(text);
      
      const botMsg: Message = {
        id: crypto.randomUUID(),
        role: "bot",
        content: botResponse,
        timestamp: new Date(),
      };
      
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 800 + Math.random() * 500); // 800-1300ms delay
  };

  const findAnswer = (query: string): string => {
    const lowerQuery = query.toLowerCase();
    
    // Keyword matching logic based on requirements
    if (lowerQuery.includes('request') || lowerQuery.includes('medical support') || lowerQuery.includes('apply')) {
      return faqData.find(faq => faq.id === "1")?.answer || "";
    }
    
    if (lowerQuery.includes('volunteer') || lowerQuery.includes('join') || lowerQuery.includes('help us')) {
      return faqData.find(faq => faq.id === "2")?.answer || "";
    }
    
    if (lowerQuery.includes('document') || lowerQuery.includes('required') || lowerQuery.includes('needed')) {
      return faqData.find(faq => faq.id === "3")?.answer || "";
    }
    
    if (lowerQuery.includes('contact') || lowerQuery.includes('reach') || lowerQuery.includes('phone') || lowerQuery.includes('email')) {
      return faqData.find(faq => faq.id === "4")?.answer || "";
    }
    
    if (lowerQuery.includes('cost') || lowerQuery.includes('free') || lowerQuery.includes('charge') || lowerQuery.includes('fee')) {
      return faqData.find(faq => faq.id === "5")?.answer || "";
    }
    
    if (lowerQuery.includes('location') || lowerQuery.includes('city') || lowerQuery.includes('where') || lowerQuery.includes('area')) {
      return faqData.find(faq => faq.id === "6")?.answer || "";
    }

    // Default fallback
    return "I'm sorry, I couldn't understand your request completely. You can ask me about requesting medical support, volunteering, required documents, or how to contact us. Alternatively, you can reach our team directly at care@jaruratcare.org.";
  };

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 max-w-4xl h-[calc(100vh-80px-200px)] flex flex-col">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" />
            FAQ Assistant
          </h1>
          <p className="text-muted-foreground mt-1">Get quick answers to common questions.</p>
        </div>
        <Button variant="outline" size="sm" onClick={handleClearChat} className="gap-2 text-muted-foreground">
          <X className="h-4 w-4" /> Clear Chat
        </Button>
      </div>

      <Card className="flex-1 flex flex-col overflow-hidden border-primary/20 shadow-md">
        <ScrollArea className="flex-1 p-4" ref={scrollRef}>
          <div className="space-y-6 pb-4">
            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`flex gap-3 max-w-[80%] ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                      msg.role === "bot" 
                        ? "bg-primary text-primary-foreground" 
                        : "bg-muted text-muted-foreground"
                    }`}>
                      {msg.role === "bot" ? <Bot className="h-5 w-5" /> : <User className="h-5 w-5" />}
                    </div>
                    
                    <div className={`px-4 py-3 rounded-2xl ${
                      msg.role === "user" 
                        ? "bg-primary text-primary-foreground rounded-tr-sm" 
                        : "bg-muted/60 text-foreground border border-border/50 rounded-tl-sm"
                    }`}>
                      <p className="text-sm md:text-base whitespace-pre-wrap">{msg.content}</p>
                      <span className={`text-[10px] block mt-1 ${msg.role === "user" ? "text-primary-foreground/70 text-right" : "text-muted-foreground"}`}>
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {isTyping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="flex gap-3 max-w-[80%]">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0">
                    <Bot className="h-5 w-5" />
                  </div>
                  <div className="px-4 py-4 rounded-2xl bg-muted/60 border border-border/50 rounded-tl-sm flex items-center gap-1">
                    <motion.div className="w-1.5 h-1.5 bg-primary/60 rounded-full" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} />
                    <motion.div className="w-1.5 h-1.5 bg-primary/60 rounded-full" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} />
                    <motion.div className="w-1.5 h-1.5 bg-primary/60 rounded-full" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} />
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </ScrollArea>

        <div className="p-4 bg-background border-t border-border/50">
          <div className="flex flex-wrap gap-2 mb-4 justify-start">
            {SUGGESTED_QUESTIONS.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(q)}
                disabled={isTyping}
                className="text-xs px-3 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary hover:bg-primary/10 transition-colors disabled:opacity-50"
              >
                {q}
              </button>
            ))}
          </div>
          
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="flex gap-2"
          >
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type your question here..."
              className="flex-1 focus-visible:ring-primary h-12"
              disabled={isTyping}
            />
            <Button 
              type="submit" 
              disabled={!inputValue.trim() || isTyping}
              className="h-12 w-12 shrink-0 rounded-xl"
              size="icon"
            >
              <Send className="h-5 w-5" />
              <span className="sr-only">Send message</span>
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}
