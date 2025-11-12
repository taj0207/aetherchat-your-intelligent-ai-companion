import React from 'react';
import { useChatStore } from '@/stores/chat-store';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { PanelLeft } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import { MODELS } from '@/lib/chat';
export function ChatHeader() {
  const model = useChatStore(s => s.model);
  const setModel = useChatStore(s => s.setModel);
  const toggleSidebar = useChatStore(s => s.toggleSidebar);
  const isMobile = useIsMobile();
  return (
    <div className="p-4 border-b flex items-center justify-between h-16">
      <div className="flex items-center gap-2">
        {isMobile && (
          <Button variant="ghost" size="icon" onClick={toggleSidebar}>
            <PanelLeft className="w-5 h-5" />
          </Button>
        )}
        <h2 className="text-lg font-semibold">Conversation</h2>
      </div>
      <div className="w-48">
        <Select value={model} onValueChange={setModel}>
          <SelectTrigger>
            <SelectValue placeholder="Select a model" />
          </SelectTrigger>
          <SelectContent>
            {MODELS.map((m) => (
              <SelectItem key={m.id} value={m.id}>
                {m.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}