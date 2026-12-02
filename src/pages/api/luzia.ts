import type { APIRoute } from 'astro';
import { getSecret } from 'astro:env/server';
import { createLuziaHandler, loadCompiledKnowledgeBase } from 'luzia-core';
// Generated from knowledge-base/ by `luzia build`.
import compiledKnowledgeBase from '../../../.luzia/knowledge-base.json';

// Rendered on demand: the chat needs a server (your pages stay static).
export const prerender = false;

// The chat and embeddings models and their API keys are read server-side
// (.env.local locally, your hosting provider in production).
const handler = createLuziaHandler({
  knowledgeBase: loadCompiledKnowledgeBase(compiledKnowledgeBase),
  env: new Proxy({}, { get: (_, name) => (typeof name === 'string' ? getSecret(name) : undefined) }),
});

export const POST: APIRoute = ({ request }) => handler(request);
// Answers CORS preflight for allowed origins.
export const OPTIONS: APIRoute = ({ request }) => handler(request);
// Tells the widget who luzIA talks about (the name in your Core), for its greeting.
export const GET: APIRoute = ({ request }) => handler(request);
