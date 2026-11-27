import { readFileSync } from 'node:fs';
import { createLuziaHandler, loadCompiledKnowledgeBase } from 'luzia-core';

// Generated from knowledge-base/ by `luzia build`, which the `build` script
// runs before every deploy (vercel.json ships it with the function).
const compiledKnowledgeBase = JSON.parse(
  readFileSync(new URL('../.luzia/knowledge-base.json', import.meta.url), 'utf8'),
);

// The chat and embeddings models and their API keys are read server-side from
// the environment (.env.local locally, your hosting provider in production).
const handler = createLuziaHandler({
  knowledgeBase: loadCompiledKnowledgeBase(compiledKnowledgeBase),
  // Your portfolio's origins (scheme + host, no path): only they may call this server.
  allowedOrigins: ['https://sergioderi.dev', 'https://www.sergioderi.dev'],
});

// A Vercel Function with the Web `Request` / `Response` signature.
export const POST = handler;
// Answers CORS preflight from the allowed origins.
export const OPTIONS = handler;
// Tells the widget who luzIA talks about (the name in your Core), for its greeting.
export const GET = handler;
