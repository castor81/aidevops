// middleware.js – az alkalmazás csak a kapun (https://ktvktraining.vercel.app) át, egyszer használható jeggyel nyitható meg
import { next } from '@vercel/functions';
export const config = { matcher: ['/', '/index.html'] };
const APP = 'ai-es-ai-fejlesztesi-folyamato';
const SB = 'https://xaklmjaexyhcbztklyqf.supabase.co';
const KEY = 'sb_publishable_KdbxMCfCt7vh3olVAoVpvQ_tJ4z8jgw'; // publikus (publishable) kulcs
const GATE = 'https://ktvktraining.vercel.app';
const blocked = () => new Response('<!doctype html><meta charset="utf-8"><p style="font:16px sans-serif;text-align:center;margin-top:20vh">Ez az alkalmazás csak a belépési felületen keresztül érhető el.</p><p style="text-align:center"><a href="' + GATE + '" target="_top">Tovább a belépéshez</a></p>', { status: 403, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
export default async function middleware(request) {
  const gt = new URL(request.url).searchParams.get('gt') || '';
  const dest = request.headers.get('sec-fetch-dest');
  if (!gt || (dest && dest !== 'iframe')) return blocked();
  try {
    const r = await fetch(SB + '/rest/v1/rpc/og_ticket_use', { method: 'POST', headers: { apikey: KEY, 'content-type': 'application/json' }, body: JSON.stringify({ p_ticket: gt, p_app: APP }) });
    if (r.ok && (await r.json()) === true) return next({ headers: { 'content-security-policy': 'frame-ancestors ' + GATE } });
  } catch { /* hiba esetén zárva marad */ }
  return blocked();
}
