// النطق والاستماع عبر Web Speech API المجانية في المتصفح.
// - speechSynthesis: يعمل غالبًا دون اتصال إذا كان في الجهاز صوت فرنسي محلي.
// - SpeechRecognition: في Chrome وأندرويد يرسل الصوت إلى خوادم المتصفح، فيحتاج اتصالًا غالبًا.
import { get } from './store.js';

const synth = typeof speechSynthesis !== 'undefined' ? speechSynthesis : null;
let voices = [];
const voiceListeners = new Set();

function loadVoices() {
  if (!synth) return;
  voices = synth.getVoices().filter((v) => /^fr(-|_|$)/i.test(v.lang));
  voices.sort((a, b) => score(b) - score(a));
  voiceListeners.forEach((f) => f(voices));
}
const score = (v) => (/fr-FR/i.test(v.lang) ? 4 : 0) + (v.localService ? 2 : 0) + (/google|natural|neural|amelie|thomas|audrey/i.test(v.name) ? 1 : 0);
if (synth) { loadVoices(); synth.addEventListener?.('voiceschanged', loadVoices); setTimeout(loadVoices, 600); }

export const frVoices = () => voices;
export const onVoices = (f) => { voiceListeners.add(f); return () => voiceListeners.delete(f); };
export function currentVoice() {
  const want = get().settings.voice;
  return voices.find((v) => v.voiceURI === want) || voices[0] || null;
}
export const ttsSupported = () => !!synth;

let speakingEl = null;
export function speak(text, { rate, el } = {}) {
  if (!synth || !text) return Promise.resolve(false);
  synth.cancel();
  speakingEl?.classList.remove('speaking');
  return new Promise((resolve) => {
    const u = new SpeechSynthesisUtterance(String(text).replace(/_{2,}/g, '…'));
    u.lang = 'fr-FR';
    const v = currentVoice();
    if (v) u.voice = v;
    u.rate = rate ?? get().settings.rate ?? 0.9;
    if (el) { speakingEl = el; el.classList.add('speaking'); }
    const end = (ok) => { el?.classList.remove('speaking'); resolve(ok); };
    u.onend = () => end(true);
    u.onerror = () => end(false);
    synth.speak(u);
    // بعض المتصفحات تتوقف بعد 15 ثانية؛ ضمان الإنهاء
    setTimeout(() => end(true), 20000);
  });
}
export const stopSpeaking = () => { synth?.cancel(); speakingEl?.classList.remove('speaking'); };

export async function speakSequence(lines, { onLine, rate } = {}) {
  let stopped = false;
  const ctl = { stop: () => { stopped = true; stopSpeaking(); } };
  ctl.done = (async () => {
    for (let i = 0; i < lines.length && !stopped; i++) {
      onLine?.(i);
      await speak(lines[i], { rate });
      await new Promise((r) => setTimeout(r, 350));
    }
    onLine?.(-1);
  })();
  return ctl;
}

// ——— التعرّف على الكلام ———
const SR = typeof window !== 'undefined' ? (window.SpeechRecognition || window.webkitSpeechRecognition) : null;
export const sttSupported = () => !!SR;

export function recognize({ timeout = 8000 } = {}) {
  return new Promise((resolve, reject) => {
    if (!SR) return reject(new Error('unsupported'));
    const r = new SR();
    r.lang = 'fr-FR';
    r.interimResults = false;
    r.maxAlternatives = 3;
    let done = false;
    const finish = (fn, v) => { if (!done) { done = true; try { r.stop(); } catch {} fn(v); } };
    r.onresult = (e) => {
      const alts = [...e.results[0]].map((a) => ({ text: a.transcript, conf: a.confidence }));
      finish(resolve, alts);
    };
    r.onerror = (e) => finish(reject, new Error(e.error || 'error'));
    r.onend = () => finish(resolve, []);
    try { r.start(); } catch (e) { finish(reject, e); }
    setTimeout(() => finish(resolve, []), timeout);
  });
}

// مقارنة كلمة بكلمة بين الجملة الهدف وما تعرّف عليه المتصفح (ليست تقييمًا للنطق)
export function compareWords(target, heard) {
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, "'").replace(/[^a-z0-9' -]/g, ' ');
  const hw = new Set(norm(heard).split(/[\s-]+/).filter(Boolean).flatMap((w) => [w, ...w.split("'")]));
  const words = target.split(/\s+/).filter((w) => /[\p{L}\d]/u.test(w));
  return words.map((w) => {
    const n = norm(w).trim();
    const parts = n.split(/[\s'-]+/).filter(Boolean);
    const hit = hw.has(n) || (parts.length > 0 && parts.every((p) => hw.has(p)));
    return { w, hit };
  });
}
