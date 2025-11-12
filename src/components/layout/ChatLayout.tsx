import React, { useEffect } from 'react';
import { Sidebar } from '@/components/chat/Sidebar';
import { ChatPanel } from '@/components/chat/ChatPanel';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import { useIsMobile } from '@/hooks/use-mobile';
import { useChatStore } from '@/stores/chat-store';
import { Toaster } from '@/components/ui/sonner';
export function ChatLayout() {
  const initialize = useChatStore(s => s.initialize);
  const isSidebarOpen = useChatStore(s => s.isSidebarOpen);
  const setSidebarOpen = useChatStore(s => s.setSidebarOpen);
  const isMobile = useIsMobile();
  useEffect(() => {
    initialize();
  }, [initialize]);
  if (isMobile) {
    return (
      <>
        <Sheet open={isSidebarOpen} onOpenChange={setSidebarOpen}>
          <SheetContent side="left" className="p-0 w-80">
            <Sidebar />
          </SheetContent>
        </Sheet>
        <ChatPanel />
        <Toaster />
      </>
    );
  }
  return (
    <div className="h-screen w-screen flex bg-background text-foreground overflow-hidden">
      <ResizablePanelGroup direction="horizontal" className="flex-1">
        <ResizablePanel defaultSize={20} minSize={15} maxSize={25} className="min-w-[280px]">
          <Sidebar />
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={80}>
          <ChatPanel />
        </ResizablePanel>
      </ResizablePanelGroup>
      <Toaster />
    </div>
  );
}