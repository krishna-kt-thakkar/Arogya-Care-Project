import { useRef, useState } from 'react';
import { auth } from '../../backend/firebase';
import { useRecords } from '../../data/useRecords';
import { REPLIES, screen } from '../../../api/_lib/safety.js';

export type Msg = { id: number; role: 'user' | 'assistant'; content: string; kind?: string };
type Report = { title: string; reportDate: string; tests: unknown[] };

/** Chat state lives in memory only. It is gone when the page closes. */
export function useAssistant(mode: 'assistant' | 'mood') {
  const { items: reports } = useRecords<Report>('reports', 3);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [pending, setPending] = useState('');
  const seq = useRef(0);
  const push = (role: Msg['role'], content: string, kind?: string) => setMessages((m) => [...m, { id: ++seq.current, role, content, kind }]);

  async function ask(question: string, consent?: boolean) {
    setBusy(true); setError('');
    try {
      const token = await auth.currentUser?.getIdToken();
      const history = messages.filter((m) => !m.kind || m.kind === 'model').map(({ role, content }) => ({ role, content }));
      const records = consent ? reports.map(({ title, reportDate, tests }) => ({ title, reportDate, tests })) : undefined;
      const r = await fetch('/api/agent', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ question, mode, history, consent, records }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || 'The assistant is not reachable right now.');
      if (j.kind === 'needs_approval') setPending(question);
      push('assistant', j.answer, j.kind);
    } catch (e) {
      setError(e instanceof TypeError ? 'No connection. In an emergency call 112.' : (e as Error).message);
    } finally { setBusy(false); }
  }

  return {
    messages, busy, error, pending, hasReports: reports.length > 0,
    send(text: string) {
      const q = text.trim().slice(0, 1000);
      if (!q || busy) return;
      setPending(''); push('user', q);
      const flag = screen(q); // urgent replies must not depend on the network
      if (flag) push('assistant', REPLIES[flag], flag); else void ask(q);
    },
    decide(share: boolean) { const q = pending; setPending(''); if (q) void ask(q, share); },
    clear() { setMessages([]); setPending(''); setError(''); },
  };
}
