// The model layer: a judge that looks at keyframes as a demanding player would, and a free player that chooses its
// own input from the picture, aiming to break things. Claude Messages API (anthropic-version 2023-06-01).
// The key is the environment variable LEDGER_CLAUDE_KEY, read only inside callClaude(); it is never printed, logged,
// written or passed on. A stub model (stubModel) answers the same calls for proving the chain without a key.
import { readFileSync } from 'node:fs';

export const MODELS = { judge: 'claude-opus-5-5', screen: 'claude-sonnet-5-5' };
// US$ per million tokens (in, out)
export const PRICES = { 'claude-opus-5-5': [4, 20], 'claude-sonnet-5-5': [3, 15] };

// The one place the key is read. Answers { text, usage, stopReason } or { error }. Only text blocks are read (the
// models think first; thinking blocks are skipped).
export async function callClaude({ model, system, content, maxTokens = 6000 }) {
  const key = process.env.LEDGER_CLAUDE_KEY;
  if (!key) return { error: 'no key in LEDGER_CLAUDE_KEY' };
  let r, j;
  try {
    r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({ model, max_tokens: maxTokens, system, messages: [{ role: 'user', content }] }),
    });
    j = await r.json();
  } catch (e) { return { error: 'the call failed: ' + String(e && e.message || e).slice(0, 200) }; }
  if (!r.ok) return { error: `the API answered ${r.status}: ${String((j && j.error && j.error.message) || '').slice(0, 200)}`, usage: j && j.usage };
  const text = (j.content || []).filter((b) => b.type === 'text').map((b) => b.text).join('\n');
  return { text, usage: j.usage || {}, stopReason: j.stop_reason };
}

// Spending: every answer's usage counted; the layer stops at the budget and says so.
export class Purse {
  constructor(budget, stub) { this.budget = budget; this.spent = 0; this.calls = 0; this.tokens = { in: 0, out: 0 }; this.stopped = null; this.stub = stub; this.byModel = {}; }
  cost(model, u) { const [pi, po] = PRICES[model] || [4, 20]; const tin = (u.input_tokens || 0) + (u.cache_creation_input_tokens || 0) + (u.cache_read_input_tokens || 0); return (tin * pi + (u.output_tokens || 0) * po) / 1e6; }
  add(model, u) {
    if (!u) return;
    const c = this.cost(model, u); this.spent += c; this.calls++;
    this.tokens.in += (u.input_tokens || 0) + (u.cache_creation_input_tokens || 0) + (u.cache_read_input_tokens || 0); this.tokens.out += u.output_tokens || 0;
    const m = (this.byModel[model] = this.byModel[model] || { calls: 0, usd: 0 }); m.calls++; m.usd += c;
  }
  // the next call may go only if a call this size still fits
  allows(estimate) { if (this.spent + estimate > this.budget) { this.stopped = this.stopped || `the model layer stopped at US$${this.spent.toFixed(2)} of its US$${this.budget} budget`; return false; } return true; }
}

const imageBlock = (path) => ({ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: readFileSync(path).toString('base64') } });
export function parseJSON(text) {
  if (!text) return null;
  const m = text.match(/```(?:json)?\s*([\s\S]*?)```/); const body = m ? m[1] : text;
  const a = body.indexOf('{'), b = body.lastIndexOf('}');
  if (a < 0 || b < a) return null;
  try { return JSON.parse(body.slice(a, b + 1)); } catch { return null; }
}

const PLAYER = `You are the player this game is made for: an adult in Switzerland who plays on a PS5 DualSense pad (or keyboard and mouse), knows what a good 2026 game looks and feels like, and has no patience for broken, ugly or placeholder work. The game is LEDGER, a crime and social game set in a British harbour town in 1990, third-person, PC. You are testing one of its labs: a small practice space for one part of the game. You are demanding: anything broken, ugly, placeholder (plain grey boxes, untextured slabs, missing parts), confusing, or not what the screen says, is a fault. On-screen prompts must name the DualSense's buttons (Cross, Circle, Square, Triangle, L1, R1, L2, R2, L3, R3, Options) when the pad is in use, never keyboard keys or Xbox names (A, B, X, Y, RT, LT, RB, LB). The cab and Frank must stand on the ground, never sink into it or float. The camera must answer the right stick and the mouse.`;

// Screening: a few keyframes at a time, each with its readout; each answer is JSON with a reason.
export async function screen(call, purse, frames, { model = MODELS.screen } = {}) {
  const content = [{ type: 'text', text: `Here are ${frames.length} pictures from a test run, each with a short readout of the game's state (where the cab and Frank are, what the script was doing, the words on screen).\nFor each picture answer as a demanding player: is anything broken, ugly, placeholder, confusing, or not what the screen says?\nAnswer with JSON only: {"frames":[{"i":<index>,"ok":true|false,"faults":[{"what":"<one short line>","where":"<where on the picture>","severity":"minor"|"major","reason":"<why a player would mind>"}]}]}` }];
  frames.forEach((f, i) => {
    content.push({ type: 'text', text: `Picture ${i}. Script: ${f.script}. Doing: ${f.label}. ${f.question ? 'Question for this picture: ' + f.question + ' ' : ''}Readout: ${JSON.stringify(f.readout)}` });
    content.push(imageBlock(f.path));
  });
  if (!purse.allows(0.05 * frames.length + 0.06)) return null;
  const r = await call({ model, system: PLAYER, content, maxTokens: 8000 });
  purse.add(model, r.usage);
  return digest(r, model);
}
// The demanding judge on one candidate fault: is it real, would a player notice?
export async function confirm(call, purse, cand, { model = MODELS.judge } = {}) {
  const content = [
    { type: 'text', text: `A first look at this picture from a test run reported: "${cand.what}" (${cand.where || ''}; ${cand.reason || ''}).${cand.question ? ' The question asked of this picture was: ' + cand.question : ''}\nScript: ${cand.script}. Doing: ${cand.label}. Readout: ${JSON.stringify(cand.readout)}\nLook for yourself. Is this a real problem a player would notice? Answer with JSON only: {"real":true|false,"title":"<the fault in a few plain words>","severity":"minor"|"major","reason":"<what you see and why it matters, or why it is not a fault>"}` },
    imageBlock(cand.path),
  ];
  if (!purse.allows(0.12)) return null;
  const r = await call({ model, system: PLAYER, content, maxTokens: 6000 });
  purse.add(model, r.usage);
  return digest(r, model);
}
// The final verdict, on everything found.
export async function verdict(call, purse, summary, { model = MODELS.judge } = {}) {
  const content = [{ type: 'text', text: `Here is everything a test run of the lab found (machine checks, the judged pictures, the free player's notes):\n${summary}\nAs the demanding player: is this lab good to play, or not yet? A machine-check fault, or a real fault a player would notice, means not yet. Answer with JSON only: {"verdict":"GOOD TO PLAY"|"NOT YET","reason":"<two or three plain sentences>"}` }];
  if (!purse.allows(0.15)) return null;
  const r = await call({ model, system: PLAYER, content, maxTokens: 6000 });
  purse.add(model, r.usage);
  return digest(r, model);
}
// The free player: the next two seconds of input, chosen from the picture and the state, to break things.
export async function choose(call, purse, pic, readout, recent, { model = MODELS.screen } = {}) {
  const content = [
    { type: 'text', text: `You are playing the lab freely to break it: drive or walk into odd places, get out and in, spin the camera, mash buttons, press the pause, push against walls, climb slopes, reverse into things. Choose what you hold for the next two seconds of game time.\nState: ${JSON.stringify(readout)}\nRecent machine-check trips: ${JSON.stringify(recent).slice(0, 600)}\nAnswer with JSON only: {"thought":"<why>","pad":{"lx":-1..1,"ly":-1..1,"rx":-1..1,"ry":-1..1,"hold":["PadRT","PadLT","PadA",...],"tap":["PadY",...]},"keys":{"hold":["KeyW",...],"tap":["KeyE",...]},"suspect":"<anything on this picture that looks wrong to you, or empty>"}\nPad names: PadA (Cross), PadB (Circle), PadX (Square), PadY (Triangle), PadLB (L1), PadRB (R1), PadLT (L2), PadRT (R2), PadLS (L3), PadRS (R3), PadStart (Options), PadBack (Create), PadUp, PadDown, PadLeft, PadRight. ly +1 is the stick pushed forward (up), ry +1 up.` },
    imageBlock(pic),
  ];
  if (!purse.allows(0.05)) return null;
  const r = await call({ model, system: PLAYER, content, maxTokens: 4000 });
  purse.add(model, r.usage);
  return digest(r, model);
}
function digest(r, model) {
  if (!r) return null;
  if (r.error) return { error: r.error, model };
  if (r.stopReason === 'refusal') return { error: 'the model refused this one', model };
  if (r.stopReason === 'max_tokens') { const j = parseJSON(r.text); return j ? Object.assign(j, { cutShort: true }) : { error: 'the answer was cut off at max_tokens before its JSON', model }; }
  const j = parseJSON(r.text);
  return j || { error: 'the answer held no JSON: ' + String(r.text || '').slice(0, 120), model };
}

// ---------- the stub: a scripted fake that returns valid answers, for proving the chain without a key ----------
// It cannot see pictures; it reads the readout beside each one. It reports a frame whose words on screen hold the
// planted fault's text, and passes everything else. Its usage is a fair guess of what the real call would count
// (pictures at about 1,230 tokens each), so the purse and the budget stop are exercised; no money is spent.
export function stubModel(plantText) {
  let n = 0;
  return async ({ model, content }) => {
    n++;
    const texts = content.filter((c) => c.type === 'text').map((c) => c.text);
    const imgs = content.filter((c) => c.type === 'image').length;
    const usage = { input_tokens: Math.round(texts.join(' ').length / 3.5) + imgs * 1230 + 400, output_tokens: 900 };
    const all = texts.join('\n');
    let out;
    if (/Choose what you hold for the next two seconds/.test(all)) {
      const plans = [{ pad: { lx: 0, ly: 1, rx: 0, ry: 0, hold: ['PadRT'], tap: [] } }, { pad: { lx: 1, ly: 0, rx: 1, ry: 0, hold: ['PadRT'], tap: [] } }, { pad: { lx: 0, ly: 0, rx: 0, ry: 0, hold: ['PadLT'], tap: [] } }, { pad: { lx: -1, ly: 0, rx: 0, ry: 0, hold: ['PadRT', 'PadA'], tap: [] } }, { keys: { hold: [], tap: ['KeyE'] } }, { pad: { lx: 0, ly: 1, rx: -1, ry: 0, hold: [], tap: ['PadY'] } }];
      out = Object.assign({ thought: `stub plan ${n % plans.length}`, suspect: plantText && all.includes(plantText) ? `the words "${plantText}" are on screen` : '' }, plans[n % plans.length]);
    } else if (/^Here are \d+ pictures/.test(texts[0] || '')) {
      const frames = [];
      texts.slice(1).forEach((t, i) => {
        const bad = plantText && t.includes(plantText);
        frames.push({ i, ok: !bad, faults: bad ? [{ what: `a magenta box saying "${plantText}" sits in the middle of the screen`, where: 'centre', severity: 'major', reason: 'placeholder text a player would see at once' }] : [] });
      });
      out = { frames };
    } else if (/A first look at this picture/.test(all)) {
      const real = !!(plantText && all.includes(plantText));
      out = { real, title: real ? 'Placeholder text box on screen' : 'not a fault', severity: real ? 'major' : 'minor', reason: real ? `the words "${plantText}" in a magenta box over the game` : 'the stub sees nothing wrong here' };
    } else if (/is this lab good to play/.test(all)) {
      out = { verdict: /real judged faults: [1-9]|machine faults: [1-9]/i.test(all) ? 'NOT YET' : 'GOOD TO PLAY', reason: 'the stub reads the counts it was given' };
    } else out = {};
    return { text: '```json\n' + JSON.stringify(out) + '\n```', usage, stopReason: 'end_turn' };
  };
}
