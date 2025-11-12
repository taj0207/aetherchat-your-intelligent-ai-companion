import React from 'react';
import { Bot, Compass, Zap, Code } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useChatStore } from '@/stores/chat-store';
const examplePrompts = [
  {
    icon: Compass,
    text: "Explain quantum computing in simple terms",
  },
  {
    icon: Code,
    text: "Write a Python script to scrape a website",
  },
  {
    icon: Zap,
    text: "What are the pros and cons of serverless architecture?",
  },
];
export function EmptyState() {
  const sendMessage = useChatStore(s => s.sendMessage);
  return (
    <div className="flex flex-col items-center justify-center h-full text-center animate-fade-in">
      <Bot className="w-16 h-16 text-primary mb-4" />
      <h2 className="text-3xl font-bold font-display mb-2">Welcome to AetherChat</h2>
      <p className="text-muted-foreground mb-8 max-w-md">
        Your intelligent AI companion. Start a conversation by typing below, or try one of these examples.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-4xl">
        {examplePrompts.map((prompt, index) => (
          <Card
            key={index}
            className="cursor-pointer hover:bg-accent transition-colors"
            onClick={() => sendMessage(prompt.text)}
          >
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base font-medium">
                <prompt.icon className="w-5 h-5 text-primary" />
                <span>{prompt.text}</span>
              </CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}