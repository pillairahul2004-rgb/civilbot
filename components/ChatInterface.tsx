
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Message, VisualizationData } from '../types';
import { getCivBotResponse } from '../services/geminiService';
import { INITIAL_MESSAGE, SAMPLE_PROMPTS } from '../constants';
import ChatMessage from './ChatMessage';
import SendIcon from './icons/SendIcon';

const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  const parseResponse = (responseText: string): { text: string; visualization?: VisualizationData } => {
    const jsonRegex = /```json\s*([\s\S]*?)\s*```/;
    const match = responseText.match(jsonRegex);

    if (match && match[1]) {
      try {
        const visualization = JSON.parse(match[1]);
        const text = responseText.replace(jsonRegex, '').trim();
        return { text, visualization };
      } catch (error) {
        console.error("Failed to parse visualization JSON:", error);
        return { text: responseText };
      }
    }
    return { text: responseText };
  };

  const handleSend = useCallback(async (prompt?: string) => {
    const userMessageText = prompt || input;
    if (!userMessageText.trim() || isLoading) return;

    const newUserMessage: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: userMessageText,
    };

    const typingBotMessage: Message = {
      id: `bot-${Date.now()}`,
      sender: 'bot',
      text: '',
      isTyping: true,
    }
    
    setMessages(prev => [...prev, newUserMessage, typingBotMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const responseText = await getCivBotResponse(userMessageText);
      const { text, visualization } = parseResponse(responseText);
      
      const newBotMessage: Message = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: text,
        visualization: visualization,
      };

      setMessages(prev => {
        const newMessages = [...prev];
        const typingIndex = newMessages.findIndex(m => m.isTyping);
        if (typingIndex !== -1) {
          newMessages[typingIndex] = newBotMessage;
        } else {
            newMessages.push(newBotMessage);
        }
        return newMessages;
      });

    } catch (error) {
      console.error(error);
      const errorMessage: Message = {
         id: `bot-${Date.now()}`,
         sender: 'bot',
         text: "Apologies, something went wrong. Please try again."
      }
       setMessages(prev => {
        const newMessages = [...prev];
        const typingIndex = newMessages.findIndex(m => m.isTyping);
        if (typingIndex !== -1) {
          newMessages[typingIndex] = errorMessage;
        } else {
            newMessages.push(errorMessage);
        }
        return newMessages;
      });
    } finally {
      setIsLoading(false);
    }
  }, [input, isLoading]);

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto bg-white/50 rounded-lg shadow-2xl backdrop-blur-sm border border-white/30">
      <header className="p-4 border-b border-gray-200/50">
        <h1 className="text-2xl font-bold text-gray-800 text-center">
          CivBot – Your Civil Engineering Learning Buddy 🏗️
        </h1>
      </header>
      
      <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
        <div ref={chatEndRef} />
      </main>

      <footer className="p-4 border-t border-gray-200/50">
         <div className="mb-2 flex flex-wrap gap-2 justify-center">
            {SAMPLE_PROMPTS.map((prompt, index) => (
              <button
                key={index}
                onClick={() => handleSend(prompt)}
                disabled={isLoading}
                className="px-3 py-1 bg-white/70 text-sm text-gray-700 rounded-full border border-gray-300 hover:bg-yellow-50 disabled:opacity-50 transition-colors"
              >
                {prompt.substring(0, 40)}...
              </button>
            ))}
          </div>
        <div className="relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Ask CivBot anything..."
            className="w-full p-3 pr-12 text-gray-800 bg-white/80 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-300 resize-none"
            rows={1}
            disabled={isLoading}
          />
          <button
            onClick={() => handleSend()}
            disabled={isLoading}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-gray-500 hover:text-orange-500 disabled:text-gray-300 transition-colors"
          >
            <SendIcon />
          </button>
        </div>
      </footer>
    </div>
  );
};

export default ChatInterface;
