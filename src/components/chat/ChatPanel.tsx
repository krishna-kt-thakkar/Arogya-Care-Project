import { useEffect, useRef, useState } from 'react';
import { Button } from '../../ui';
import { useAssistant } from './useAssistant';
import '../../pages/part3.css';

type Recognition = { lang: string; start(): void; stop(): void; onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null; onend: (() => void) | null; onerror: (() => void) | null };

export default function ChatPanel({ mode, intro, compact = false }: { mode: 'assistant' | 'mood'; intro: string; compact?: boolean }) {
  const chat = useAssistant(mode);
  const [text, setText] = useState('');
  const [speak, setSpeak] = useState(false);
  const [listening, setListening] = useState(false);
  const rec = useRef<Recognition | null>(null);
  const list = useRef<HTMLDivElement>(null);
  const speechWindow = window as unknown as Record<string, (new () => Recognition) | undefined>;
  const Speech = speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition;

  useEffect(() => { list.current?.scrollTo({ top: list.current.scrollHeight }); }, [chat.messages, chat.busy]);
  useEffect(() => {
    const last = chat.messages[chat.messages.length - 1];
    if (speak && last?.role === 'assistant' && 'speechSynthesis' in window) {
      speechSynthesis.cancel(); speechSynthesis.speak(new SpeechSynthesisUtterance(last.content));
    }
  }, [chat.messages, speak]);
  useEffect(() => () => { rec.current?.stop(); window.speechSynthesis?.cancel(); }, []);

  const send = () => { chat.send(text); if (!chat.busy) setText(''); };
  const listen = () => {
    if (listening) { rec.current?.stop(); return; }
    const r: Recognition = new Speech!();
    r.lang = navigator.language || 'en-IN';
    r.onresult = (e) => setText(e.results[0][0].transcript);
    r.onend = r.onerror = () => setListening(false);
    rec.current = r; setListening(true); r.start();
  };

  return (
    <div className="flex flex-col gap-3 min-h-0 flex-1">
      <p className="text-sm">{intro} It does not diagnose or set doses. Emergency: <a className="underline" href="tel:112">112</a>, ambulance <a className="underline" href="tel:108">108</a>, Tele-MANAS <a className="underline" href="tel:14416">14416</a>.</p>
      <div ref={list} className={`space-y-2 overflow-y-auto ${compact ? 'flex-1 min-h-0' : 'h-[45vh]'}`} aria-live="polite">
        {!chat.messages.length && <p className="text-sm opacity-70">No messages yet. This chat is not saved.</p>}
        {chat.messages.map((m) => (
          <div key={m.id} className={`p3-msg ${m.role === 'user' ? 'me' : 'bot'} ${m.kind === 'crisis' || m.kind === 'emergency' ? 'alert' : ''}`}>{m.content}</div>
        ))}
        {chat.busy && <p className="text-sm opacity-70">Writing a reply…</p>}
      </div>
      {chat.pending && (
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => chat.decide(true)} disabled={!chat.hasReports}>{chat.hasReports ? 'Share report values' : 'No saved reports'}</Button>
          <Button variant="quiet" onClick={() => chat.decide(false)}>Answer without them</Button>
        </div>
      )}
      {chat.error && <p role="alert" className="text-sm text-red-700 dark:text-red-400">{chat.error}</p>}
      <div className="flex gap-2">
        <input aria-label="Your message" value={text} maxLength={1000} onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && !e.nativeEvent.isComposing) send(); }}
          placeholder="Type your message" className="flex-1 min-w-0 rounded-lg border border-slate-400/50 bg-transparent p-3" />
        <Button onClick={send} disabled={!text.trim() || chat.busy}>Send</Button>
      </div>
      {!compact && (
        <div className="flex flex-wrap gap-2 text-sm">
          {Speech && <Button variant="quiet" onClick={listen}>{listening ? 'Stop listening' : 'Speak'}</Button>}
          <Button variant="quiet" aria-pressed={speak} onClick={() => { window.speechSynthesis?.cancel(); setSpeak(!speak); }}>{speak ? 'Stop reading aloud' : 'Read replies aloud'}</Button>
          <Button variant="quiet" onClick={chat.clear}>Clear chat</Button>
          {Speech && <span className="opacity-70 self-center">Voice input may be processed by your browser maker.</span>}
        </div>
      )}
    </div>
  );
}
