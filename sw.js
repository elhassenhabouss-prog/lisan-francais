// عامل الخدمة: تخزين كل ملفات التطبيق للعمل دون اتصال.
const VERSION = 'lisan-v1.0.1';
const FILES = [
  './', 'index.html', 'manifest.webmanifest', 'css/fonts.css', 'css/app.css',
  'js/app.js', 'js/ui.js', 'js/i18n.js', 'js/store.js', 'js/speech.js', 'js/check.js', 'js/lex.js', 'js/gen.js', 'js/exercise.js', 'js/course.js', 'js/wordsheet.js', 'js/blocks.js', 'js/conj.js', 'js/numbers.js',
  'js/views/home.js', 'js/views/path.js', 'js/views/lesson.js', 'js/views/practice.js', 'js/views/review.js', 'js/views/words.js', 'js/views/conjugate.js', 'js/views/dialogues.js', 'js/views/pharma.js', 'js/views/listen.js', 'js/views/progress.js', 'js/views/settings.js', 'js/views/onboarding.js', 'js/views/placement.js',
  'data/curriculum.js', 'data/foundation.js', 'data/grammar.js', 'data/vocab.js', 'data/dialogues.js', 'data/pharma.js',
  'assets/fonts/alexandria-arabic.woff2', 'assets/fonts/alexandria-latin.woff2', 'assets/fonts/alexandria-latin-ext.woff2', 'assets/fonts/marcellus-latin.woff2', 'assets/fonts/marcellus-latin-ext.woff2',
  'assets/icons/icon.svg', 'assets/icons/icon-192.png', 'assets/icons/icon-512.png', 'assets/icons/maskable-512.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// الشبكة أولًا للملفات المحلية مع الرجوع إلى المخزّن، حتى تصل التحديثات فور توفّر الاتصال
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(e.request, copy)); }
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error())))
  );
});
