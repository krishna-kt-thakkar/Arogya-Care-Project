// Server-side assistant. Keys never reach the browser. Safety checks run before anything else after sign-in.
import { getUser, limited } from './_lib/auth.js';
import { buildGraph, cleanHistory } from './_lib/assistantGraph.js';
import { screen } from './_lib/safety.js';

async function callOpenAI(messages) {
  const r = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
    body: JSON.stringify({ model: process.env.OPENAI_MODEL || 'gpt-4o-mini', max_tokens: 500, messages }),
    signal: AbortSignal.timeout(25000),
  });
  if (!r.ok) throw new Error(`model ${r.status}`);
  const text = (await r.json()).choices?.[0]?.message?.content;
  if (!text) throw new Error('empty answer');
  return text;
}
const graph = buildGraph(callOpenAI);

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  const user = await getUser(req);
  if (!user) return res.status(401).json({ error: 'Please sign in again.' });
  // data, heartRate and sessionSteps are what DevicesPage already sends.
  const { question = '', mode = 'assistant', history, records, consent, data, heartRate, sessionSteps } = req.body || {};
  const q = String(question).slice(0, 1000).trim();
  if (!q) return res.status(400).json({ error: 'Type a question.' });
  if (!screen(q)) {
    if (limited(user.localId, 8)) return res.status(429).json({ error: 'Please wait a minute and try again.' });
    if (!process.env.OPENAI_API_KEY) return res.status(503).json({ error: 'The AI assistant is not configured yet.' });
  }
  try {
    const out = await graph.invoke({
      question: q, mode, history: cleanHistory(history), consent,
      records: records ?? data, extra: { heartRate, sessionSteps },
    });
    return res.json({ answer: out.answer, kind: out.kind });
  } catch {
    return res.status(502).json({ error: 'The AI service failed. Try again.' });
  }
}
