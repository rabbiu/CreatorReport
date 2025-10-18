import { useState } from 'react';
import { useLocation } from 'wouter';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Header from '@/components/Header';
import { Send } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'ai';
  timestamp: string;
}

const initialMessages: Message[] = [
  { id: 1, text: 'Hello! How can I help you today?', sender: 'ai', timestamp: '10:00 AM' },
];

export default function CustomerSupportPage() {
  const [, setLocation] = useLocation();
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputText, setInputText] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: inputText,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
    };

    setMessages([...messages, userMessage]);
    setInputText('');

    setTimeout(() => {
      const aiMessage: Message = {
        id: messages.length + 2,
        text: 'Thank you for your message. Our AI assistant is processing your request. For immediate assistance with deposits, withdrawals, or MPIN issues, please check our FAQ section.',
        sender: 'ai',
        timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, aiMessage]);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex flex-col pb-16">
      <Header title="Customer Support" showBack onBack={() => setLocation('/profile')} />
      
      <div className="flex-1 p-4 overflow-y-auto">
        <div className="space-y-4 mb-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              data-testid={`message-${message.sender}`}
            >
              <Card className={`max-w-[80%] ${message.sender === 'user' ? 'bg-primary text-primary-foreground' : ''}`}>
                <div className="p-3">
                  <p className="text-sm">{message.text}</p>
                  <p className={`text-xs mt-1 ${message.sender === 'user' ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                    {message.timestamp}
                  </p>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 border-t border-border bg-background">
        <form onSubmit={handleSend} className="flex gap-2">
          <Input
            type="text"
            placeholder="Type your message..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            data-testid="input-chat-message"
            className="flex-1"
          />
          <Button type="submit" size="icon" data-testid="button-send-message">
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}
