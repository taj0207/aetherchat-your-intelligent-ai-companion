import React from 'react';
import { useChatStore } from '@/stores/chat-store';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Plus, MessageSquare, Trash2, Bot } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
export function Sidebar() {
  const sessions = useChatStore(s => s.sessions);
  const activeSessionId = useChatStore(s => s.activeSessionId);
  const newSession = useChatStore(s => s.newSession);
  const switchSession = useChatStore(s => s.switchSession);
  const deleteSession = useChatStore(s => s.deleteSession);
  const setSidebarOpen = useChatStore(s => s.setSidebarOpen);
  const isMobile = useIsMobile();
  const handleSwitchSession = (sessionId: string) => {
    switchSession(sessionId);
    if (isMobile) {
      setSidebarOpen(false);
    }
  };
  const handleNewSession = () => {
    newSession();
    if (isMobile) {
      setSidebarOpen(false);
    }
  };
  return (
    <div className="h-full flex flex-col bg-muted/50 border-r">
      <div className="p-4 border-b flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bot className="w-7 h-7 text-primary" />
          <h1 className="text-xl font-bold font-display">AetherChat</h1>
        </div>
        <Button variant="ghost" size="icon" onClick={handleNewSession} className="transition-transform hover:scale-110">
          <Plus className="w-5 h-5" />
        </Button>
      </div>
      <ScrollArea className="flex-1">
        <div className="p-2 space-y-1">
          {sessions.map((session) => (
            <div
              key={session.id}
              className={cn(
                "group flex items-center justify-between p-2 rounded-md cursor-pointer transition-colors",
                activeSessionId === session.id
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-accent hover:text-accent-foreground"
              )}
              onClick={() => handleSwitchSession(session.id)}
            >
              <div className="flex items-center gap-3 overflow-hidden">
                <MessageSquare className="w-4 h-4 flex-shrink-0" />
                <div className="flex-1 truncate">
                  <p className="text-sm font-medium truncate">{session.title}</p>
                  <p className={cn("text-xs truncate", activeSessionId === session.id ? "text-primary-foreground/70" : "text-muted-foreground")}>
                    {formatDistanceToNow(new Date(session.lastActive), { addSuffix: true })}
                  </p>
                </div>
              </div>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className={cn(
                      "h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity",
                      activeSessionId === session.id ? "hover:bg-primary/80" : "hover:bg-destructive/20"
                    )}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This will permanently delete the chat session "{session.title}". This action cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={() => deleteSession(session.id)} className="bg-destructive hover:bg-destructive/90">
                      Delete
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          ))}
        </div>
      </ScrollArea>
      <div className="p-4 border-t text-center text-xs text-muted-foreground">
        <p>Built with ❤️ at Cloudflare</p>
        <p className="mt-1 opacity-70">AI request limits apply across all users.</p>
      </div>
    </div>
  );
}