import { useEffect, useRef } from "react";
import { useParams, useLocation } from "wouter";
import { useApp } from "@/hooks/use-apps";
import { Sidebar } from "@/components/Sidebar";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";
import { ArrowLeft, Copy, Share2, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

export default function AppView() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const { data: app, isLoading, error } = useApp(Number(id));
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);
  
  if (error || (!isLoading && !app)) {
    return (
      <div className="flex h-screen bg-background text-foreground">
        <Sidebar />
        <main className="flex-1 ml-80 flex items-center justify-center">
          <div className="text-center space-y-4">
            <h2 className="text-2xl font-bold font-display">App not found</h2>
            <Button onClick={() => setLocation("/")} variant="outline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </div>
        </main>
      </div>
    );
  }

  const handleCopy = () => {
    if (app?.response) {
      navigator.clipboard.writeText(app.response);
      setCopied(true);
      toast({ title: "Copied to clipboard" });
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden font-sans">
      <Sidebar />
      
      <main className="flex-1 ml-80 flex flex-col h-full relative">
        {/* Header */}
        <div className="h-16 border-b border-border/50 bg-background/80 backdrop-blur-md flex items-center justify-between px-8 z-10 sticky top-0">
          <div className="flex items-center gap-4 min-w-0">
            {isLoading ? (
              <Skeleton className="h-6 w-48 rounded" />
            ) : (
              <h1 className="text-lg font-medium truncate font-display" title={app?.prompt}>
                {app?.prompt}
              </h1>
            )}
          </div>
          
          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-muted-foreground hover:text-foreground"
              onClick={handleCopy}
            >
              {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
              {copied ? "Copied" : "Copy Code"}
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              className="border-primary/20 hover:bg-primary/5 hover:border-primary/40 text-primary"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto px-8 py-10">
            {isLoading ? (
              <div className="space-y-8 animate-pulse">
                <div className="space-y-4">
                  <Skeleton className="h-10 w-3/4 rounded-lg" />
                  <Skeleton className="h-4 w-full rounded" />
                  <Skeleton className="h-4 w-5/6 rounded" />
                  <Skeleton className="h-4 w-4/6 rounded" />
                </div>
                <div className="space-y-4 pt-4">
                  <Skeleton className="h-8 w-1/3 rounded-lg" />
                  <div className="border border-white/5 bg-card/50 h-64 rounded-xl" />
                </div>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <div className="bg-card/30 rounded-2xl p-8 border border-white/5 shadow-2xl backdrop-blur-sm min-h-[500px]">
                  <MarkdownRenderer content={app?.response || ""} />
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
