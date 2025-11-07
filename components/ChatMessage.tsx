
import React from 'react';
import { Message } from '../types';
import BotIcon from './icons/BotIcon';
import Visualization from './Visualization';

interface ChatMessageProps {
  message: Message;
}

const TypingIndicator: React.FC = () => (
  <div className="flex items-center space-x-1 p-2">
    <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse [animation-delay:-0.3s]"></div>
    <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse [animation-delay:-0.15s]"></div>
    <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
  </div>
);

// A simple parser for basic markdown and math-like expressions
const formatText = (text: string) => {
  let formattedText = text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Bold
    .replace(/\*(.*?)\*/g, '<em>$1</em>') // Italics
    .replace(/_{([^}]+)}/g, '<sub>$1</sub>') // Subscript e.g., M_{max}
    .replace(/\^\{?([\w\d]+)\}?/g, '<sup>$1</sup>') // Superscript e.g., L^2
    .replace(/(\n)/g, '<br />'); // Newlines
  return formattedText;
};

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isBot = message.sender === 'bot';

  if (isBot && message.isTyping) {
    return (
       <div className="flex items-start gap-3">
        <BotIcon />
        <div className="px-4 py-3 bg-white border border-gray-200 rounded-lg shadow-sm">
          <TypingIndicator />
        </div>
      </div>
    )
  }

  return (
    <div className={`flex items-start gap-3 ${!isBot ? 'flex-row-reverse' : ''}`}>
      {isBot && <BotIcon />}
      <div
        className={`max-w-xl px-4 py-3 rounded-lg shadow-sm ${
          isBot
            ? 'bg-white border border-gray-200'
            : 'bg-orange-100'
        }`}
      >
        <div 
          className="prose prose-sm max-w-none text-gray-800" 
          dangerouslySetInnerHTML={{ __html: formatText(message.text) }}
        />
        {message.visualization && (
          <div className="mt-4">
            <Visualization data={message.visualization} />
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatMessage;
