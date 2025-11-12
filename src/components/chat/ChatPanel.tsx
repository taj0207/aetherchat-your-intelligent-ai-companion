import React from 'react';
import { ChatHeader } from './ChatHeader';
import { MessageList } from './MessageList';
import { ChatInput } from './ChatInput';
export function ChatPanel() {
  return (
    <div className="h-full flex flex-col">
      <ChatHeader />
      <MessageList />
      <ChatInput />
    </div>
  );
}