import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { MessageCircle, X } from 'lucide-react';
import ChatWidget from './ChatWidget';

export default function ChatbotIcon() {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();
  if (pathname.startsWith('/ai-')) return null; // these pages already are a chat
  return (
    <>
      <button onClick={() => setIsOpen(!isOpen)} aria-expanded={isOpen} aria-label={isOpen ? 'Close assistant' : 'Open assistant'}
        className="fixed bottom-4 right-4 z-50 p-4 rounded-full bg-teal-700 text-white shadow-lg">
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
      <ChatWidget isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
