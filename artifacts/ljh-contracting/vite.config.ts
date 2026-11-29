import path from 'path';
import { readFile } from 'node:fs/promises';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import { pages, updateMeta } from './scripts/seo.mjs';

import runtimeErrorOverlay from '@replit/vite-plugin-runtime-error-modal';

// Replit supplies these values for the preview; local and Netlify builds do not.
const port = Number(process.env.PORT ?? '4173');

if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${process.env.PORT}"`);
}

const basePath = process.env.BASE_PATH ?? '/';

export default defineConfig({
  base: basePath,
  plugins: [
    {
      name: 'harrison-homes-prerender-dev',
      apply: 'serve',
      configureServer(server) {
        server.middlewares.use(async (req, res, next) => {
          if (req.method !== 'GET') return next();
          const pathname = req.url?.split(/[?#]/)[0] ?? '';
          const page = pages.find(
            (item) =>
              item.pathname === pathname ||
              (item.pathname !== '/' && `${item.pathname}/` === pathname),
          );
          if (!page) return next();

          try {
            const shell = await readFile(
              path.resolve(import.meta.dirname, 'index.html'),
              'utf8',
            );
            const template = await server.transformIndexHtml(pathname, shell);
            const { renderPage } = await server.ssrLoadModule(
              '/src/entry-server.tsx',
            );
            const html = updateMeta(template, page).replace(
              '<div id="root"></div>',
              `<div id="root">${renderPage(page.pathname)}</div>`,
            );
            res.statusCode = 200;
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.end(html);
          } catch (error) {
            server.ssrFixStacktrace(error as Error);
            next(error);
          }
        });
      },
    },
    react(),
    tailwindcss(),
    runtimeErrorOverlay(),
    ...(process.env.NODE_ENV !== 'production' &&
    process.env.REPL_ID !== undefined
      ? [
          await import('@replit/vite-plugin-cartographer').then((m) =>
            m.cartographer({
              root: path.resolve(import.meta.dirname, '..'),
            }),
          ),
          await import('@replit/vite-plugin-dev-banner').then((m) =>
            m.devBanner(),
          ),
        ]
      : []),
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
      '@assets': path.resolve(
        import.meta.dirname,
        '..',
        '..',
        'attached_assets',
      ),
    },
    dedupe: ['react', 'react-dom'],
  },
  root: path.resolve(import.meta.dirname),
  build: {
    outDir: path.resolve(import.meta.dirname, 'dist/public'),
    emptyOutDir: true,
    manifest: true,
  },
  server: {
    port,
    strictPort: true,
    host: '0.0.0.0',
    allowedHosts: true,
    fs: {
      strict: true,
    },
  },
  preview: {
    port,
    host: '0.0.0.0',
    allowedHosts: true,
  },
});
