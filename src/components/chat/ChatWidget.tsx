import { Link } from 'react-router-dom';
import ChatPanel from './ChatPanel';

export default function ChatWidget({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  // Kept mounted so closing the panel does not lose the chat.
  return (
    <div role="dialog" aria-label="Health assistant" hidden={!isOpen}
      className="p3-solid fixed bottom-20 right-3 z-[55] w-[22.5rem] max-w-[calc(100vw-1.5rem)] h-[31rem] max-h-[calc(100vh-7rem)] bg-brand-bg text-primary-custom rounded-2xl border border-slate-400/40 shadow-2xl p-4"
      style={isOpen ? { display: 'flex', flexDirection: 'column' } : undefined}>
      <div className="flex justify-between items-center mb-2">
        <h2 className="font-semibold">Health assistant</h2>
        <button onClick={onClose} className="underline text-sm">Close</button>
      </div>
      <ChatPanel mode="assistant" compact intro="Ask a general health question." />
      <p className="text-sm mt-2 flex gap-4">
        <Link className="underline" to="/ai-assistant" onClick={onClose}>Full page</Link>
        <Link className="underline" to="/ai-mood-companion" onClick={onClose}>Mood companion</Link>
      </p>
    </div>
  );
}
