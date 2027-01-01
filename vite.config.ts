import type { ViteDevServer } from 'vite';
import type { IncomingMessage, ServerResponse } from 'http';
import { loadEnv } from 'vite';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
const localApi = () => ({
  name: 'local-api',
  configureServer(server: ViteDevServer) {
    Object.assign(process.env, loadEnv('development', process.cwd(), ''));
    server.middlewares.use('/api', async (incoming: IncomingMessage, outgoing: ServerResponse, next: () => void) => {
      const req = incoming as Req; const res = outgoing as Res;
      const name = req.url.split('?')[0].slice(1);
      if (!/^(agent|blood)$/.test(name)) return next();
      let raw = ''; for await (const c of req) raw += c;
      try { req.body = raw ? JSON.parse(raw) : {}; } catch { req.body = {}; }
      req.query = Object.fromEntries(new URL(req.url, 'http://x').searchParams);
      res.status = (n: number) => { res.statusCode = n; return res; };
      res.json = (v: unknown) => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(v)); };
      try { await (await server.ssrLoadModule(`/api/${name}.js`)).default(req, res); }
      catch (e) { console.error(e); res.status(500).json({ error: 'Server error' }); }
    });
  },
});

type Req = IncomingMessage & { url: string; body?: unknown; query?: unknown };
type Res = ServerResponse & { status: (n: number) => Res; json: (body: unknown) => void };

export default defineConfig({
  plugins: [localApi(), react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
