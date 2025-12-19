import { useState } from "react";
import { useLocation } from "wouter";
import { useGenerateApp } from "@/hooks/use-apps";
import { Sidebar } from "@/components/Sidebar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { Sparkles, Wand2, Zap, Code2, ArrowRight } from "lucide-react";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const { mutate: generateApp, isPending } = useGenerateApp();
  const [, setLocation] = useLocation();

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    generateApp(prompt, {
      onSuccess: (data) => {
        setLocation(`/app/${data.id}`);
      },
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      handleGenerate();
    }
  };

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden font-sans">
      <Sidebar />
      
      <main className="flex-1 ml-80 flex flex-col relative z-10">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] pointer-events-none -z-10 opacity-50" />
        <div className="absolute bottom-0 left-20 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none -z-10 opacity-30" />

        <div className="flex-1 flex flex-col items-center justify-center max-w-3xl mx-auto w-full px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center mb-10 space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-primary-foreground mb-4">
              <Sparkles className="w-3 h-3" />
              <span>AI-Powered Development</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-white/90 to-white/50 pb-2">
              What do you want to build?
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Describe your app idea in plain English. Our AI will generate the concept, architecture, and code structure for you instantly.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="w-full relative group"
          >
            <div className="absolute -inset-0.5 bg-gradient-to-r from-primary via-purple-500 to-blue-500 rounded-2xl opacity-30 blur group-hover:opacity-60 transition duration-500" />
            
            <div className="relative bg-[#0F0F12] border border-white/10 rounded-xl shadow-2xl overflow-hidden">
              <Textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="E.g., A task management dashboard with a dark mode toggle, drag-and-drop kanban board, and real-time collaboration features..."
                className="w-full min-h-[160px] bg-transparent border-0 resize-none p-6 text-lg focus-visible:ring-0 placeholder:text-muted-foreground/50 leading-relaxed font-sans"
              />
              
              <div className="flex items-center justify-between px-6 py-4 bg-white/5 border-t border-white/5">
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <Zap className="w-3 h-3" />
                    <span>Instant Preview</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Code2 className="w-3 h-3" />
                    <span>Clean Code</span>
                  </div>
                </div>

                <Button 
                  onClick={handleGenerate}
                  disabled={!prompt.trim() || isPending}
                  className={`
                    px-6 h-10 rounded-lg font-semibold transition-all duration-300
                    ${isPending 
                      ? "bg-muted text-muted-foreground cursor-not-allowed" 
                      : "bg-primary hover:bg-primary/90 text-white shadow-[0_0_20px_rgba(124,58,237,0.3)] hover:shadow-[0_0_30px_rgba(124,58,237,0.5)]"
                    }
                  `}
                >
                  {isPending ? (
                    <>
                      <Wand2 className="w-4 h-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      Generate App
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-0.5 transition-transform" />
                    </>
                  )}
                </Button>
              </div>
            </div>
            
            <div className="text-center mt-3 text-xs text-muted-foreground/60 font-mono">
              Press <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white/80 mx-1">Cmd</kbd> + <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white/80 mx-1">Enter</kbd> to generate
            </div>
          </motion.div>
          
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl px-4">
            {[
              { label: "Todo App", desc: "Classic task manager with categories" },
              { label: "Blog Platform", desc: "Markdown editor with CMS features" },
              { label: "Dashboard", desc: "Analytics view with charts and data" }
            ].map((item, i) => (
              <motion.button
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + (i * 0.1) }}
                onClick={() => setPrompt(`Build a ${item.label.toLowerCase()}: ${item.desc}`)}
                className="text-left p-4 rounded-xl bg-card border border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all group"
              >
                <h3 className="text-sm font-semibold text-foreground group-hover:text-primary mb-1">{item.label}</h3>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </motion.button>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
