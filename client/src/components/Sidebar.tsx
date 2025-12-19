import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { useApps } from "@/hooks/use-apps";
import { formatDistanceToNow } from "date-fns";
import { Plus, Box, Loader2, Sparkles, LayoutGrid } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Sidebar() {
  const [location] = useLocation();
  const { data: apps, isLoading } = useApps();

  return (
    <div className="w-80 h-screen border-r border-border bg-card/50 flex flex-col glass fixed left-0 top-0 z-20">
      <div className="p-6 border-b border-border/50">
        <Link href="/" className="flex items-center gap-3 group mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center shadow-lg shadow-primary/25 group-hover:scale-105 transition-transform duration-200">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-display font-bold text-xl tracking-tight text-white">AppGen AI</h1>
            <p className="text-xs text-muted-foreground font-mono">v1.0.0-beta</p>
          </div>
        </Link>
        
        <Link href="/">
          <Button 
            className="w-full justify-start gap-2 bg-secondary/50 hover:bg-secondary border border-white/5 text-white shadow-none" 
            size="lg"
          >
            <Plus className="w-4 h-4" />
            New Project
          </Button>
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
          <LayoutGrid className="w-3 h-3" />
          Your History
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-8 text-muted-foreground">
            <Loader2 className="w-5 h-5 animate-spin" />
          </div>
        ) : apps?.length === 0 ? (
          <div className="text-center py-8 px-4 border border-dashed border-border rounded-xl">
            <p className="text-sm text-muted-foreground">No apps generated yet.</p>
            <p className="text-xs text-muted-foreground/60 mt-1">Start by creating your first project!</p>
          </div>
        ) : (
          <div className="space-y-1">
            {apps?.map((app) => (
              <Link key={app.id} href={`/app/${app.id}`}>
                <div 
                  className={`
                    group flex items-start gap-3 p-3 rounded-xl transition-all duration-200 cursor-pointer border
                    ${location === `/app/${app.id}` 
                      ? "bg-primary/10 border-primary/20 text-primary-foreground shadow-sm" 
                      : "hover:bg-accent/5 border-transparent hover:border-accent/10 text-muted-foreground hover:text-foreground"
                    }
                  `}
                >
                  <Box className={`w-4 h-4 mt-1 shrink-0 ${location === `/app/${app.id}` ? "text-primary" : "text-muted-foreground group-hover:text-primary transition-colors"}`} />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium truncate leading-tight mb-1 group-hover:text-primary transition-colors">
                      {app.prompt}
                    </h3>
                    <p className="text-[10px] opacity-60 font-mono">
                      {app.createdAt ? formatDistanceToNow(new Date(app.createdAt), { addSuffix: true }) : 'Just now'}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      <div className="p-4 border-t border-border/50 bg-background/50 backdrop-blur-sm">
        <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-cyan-500 flex items-center justify-center text-xs font-bold text-white ring-2 ring-background">
            JS
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium text-foreground truncate">Jane Smith</p>
            <p className="text-xs text-muted-foreground truncate">Free Plan</p>
          </div>
        </div>
      </div>
    </div>
  );
}
