// Keeps the whole app on the device. tool/build_web.py fills in the version and the files.
const VERSION = '08c248236dd7';
const FILES = ["assets/AssetManifest.bin", "assets/AssetManifest.bin.json", "assets/FontManifest.json", "assets/NOTICES", "assets/assets/fonts/BarlowCondensed-Bold.ttf", "assets/assets/fonts/BarlowCondensed-OFL.txt", "assets/assets/fonts/BarlowCondensed-SemiBold.ttf", "assets/assets/fonts/SofiaSansExtraCondensed-OFL.txt", "assets/assets/fonts/SofiaSansExtraCondensed.ttf", "assets/assets/fonts/SpaceGrotesk-OFL.txt", "assets/assets/fonts/SpaceGrotesk.ttf", "assets/assets/voice/de/das-war-das-training-fuer-heute-gut-gemacht.mp3", "assets/assets/voice/de/geschafft-das-war-richtig-stark-jetzt-locker-auslaufen.mp3", "assets/assets/voice/de/gleich-kommt-beidarmiger-swing.mp3", "assets/assets/voice/de/gleich-kommt-bent-over-row.mp3", "assets/assets/voice/de/gleich-kommt-floor-press.mp3", "assets/assets/voice/de/gleich-kommt-glute-bridge.mp3", "assets/assets/voice/de/gleich-kommt-goblet-squat.mp3", "assets/assets/voice/de/gleich-kommt-halo.mp3", "assets/assets/voice/de/gleich-kommt-kettlebell-deadlift.mp3", "assets/assets/voice/de/gleich-kommt-plank.mp3", "assets/assets/voice/de/gleich-kommt-reverse-lunge.mp3", "assets/assets/voice/de/gleich-kommt-suitcase-carry.mp3", "assets/assets/voice/de/jetzt-beidarmiger-swing.mp3", "assets/assets/voice/de/jetzt-bent-over-row.mp3", "assets/assets/voice/de/jetzt-floor-press.mp3", "assets/assets/voice/de/jetzt-glute-bridge.mp3", "assets/assets/voice/de/jetzt-goblet-squat.mp3", "assets/assets/voice/de/jetzt-halo.mp3", "assets/assets/voice/de/jetzt-kettlebell-deadlift.mp3", "assets/assets/voice/de/jetzt-plank.mp3", "assets/assets/voice/de/jetzt-reverse-lunge.mp3", "assets/assets/voice/de/jetzt-suitcase-carry.mp3", "assets/assets/voice/de/kurze-pause-als-naechstes-kommt-beidarmiger-swing.mp3", "assets/assets/voice/de/kurze-pause-als-naechstes-kommt-bent-over-row.mp3", "assets/assets/voice/de/kurze-pause-als-naechstes-kommt-floor-press.mp3", "assets/assets/voice/de/kurze-pause-als-naechstes-kommt-glute-bridge.mp3", "assets/assets/voice/de/kurze-pause-als-naechstes-kommt-goblet-squat.mp3", "assets/assets/voice/de/kurze-pause-als-naechstes-kommt-halo.mp3", "assets/assets/voice/de/kurze-pause-als-naechstes-kommt-kettlebell-deadlift.mp3", "assets/assets/voice/de/kurze-pause-als-naechstes-kommt-plank.mp3", "assets/assets/voice/de/kurze-pause-als-naechstes-kommt-reverse-lunge.mp3", "assets/assets/voice/de/kurze-pause-als-naechstes-kommt-suitcase-carry.mp3", "assets/assets/voice/de/nimm-12-kilo.mp3", "assets/assets/voice/de/nimm-16-kilo.mp3", "assets/assets/voice/de/nimm-20-kilo.mp3", "assets/assets/voice/de/nimm-24-kilo.mp3", "assets/assets/voice/de/nimm-28-kilo.mp3", "assets/assets/voice/de/nimm-32-kilo.mp3", "assets/assets/voice/de/nimm-8-kilo.mp3", "assets/assets/voice/de/noch-zehn-sekunden-du-schaffst-das.mp3", "assets/assets/voice/de/rundenpause-gut-gemacht-danach-kommt-die-letzte-runde.mp3", "assets/assets/voice/de/rundenpause-gut-gemacht-danach-kommt-runde-2.mp3", "assets/assets/voice/de/rundenpause-gut-gemacht-danach-kommt-runde-3.mp3", "assets/assets/voice/de/rundenpause-gut-gemacht-danach-kommt-runde-4.mp3", "assets/assets/voice/de/rundenpause-gut-gemacht-danach-kommt-runde-5.mp3", "assets/assets/voice/de/rundenpause-gut-gemacht-danach-kommt-runde-6.mp3", "assets/assets/voice/de/rundenpause-gut-gemacht-danach-kommt-runde-7.mp3", "assets/assets/voice/de/schoen-dass-du-da-bist-wir-waermen-uns-locker-auf.mp3", "assets/assets/voice/de/und-jetzt-die-andere-seite-rechts.mp3", "assets/assets/voice/de/weiter-geht-es.mp3", "assets/assets/voice/de/weiter-mit-beidarmiger-swing.mp3", "assets/assets/voice/de/weiter-mit-bent-over-row.mp3", "assets/assets/voice/de/weiter-mit-floor-press.mp3", "assets/assets/voice/de/weiter-mit-glute-bridge.mp3", "assets/assets/voice/de/weiter-mit-goblet-squat.mp3", "assets/assets/voice/de/weiter-mit-halo.mp3", "assets/assets/voice/de/weiter-mit-kettlebell-deadlift.mp3", "assets/assets/voice/de/weiter-mit-plank.mp3", "assets/assets/voice/de/weiter-mit-reverse-lunge.mp3", "assets/assets/voice/de/weiter-mit-suitcase-carry.mp3", "assets/assets/voice/de/wir-beginnen-links.mp3", "assets/assets/voice/de/wir-halten-kurz-an.mp3", "assets/assets/voice/de/wir-starten-mit-beidarmiger-swing.mp3", "assets/assets/voice/de/wir-starten-mit-bent-over-row.mp3", "assets/assets/voice/de/wir-starten-mit-floor-press.mp3", "assets/assets/voice/de/wir-starten-mit-glute-bridge.mp3", "assets/assets/voice/de/wir-starten-mit-goblet-squat.mp3", "assets/assets/voice/de/wir-starten-mit-halo.mp3", "assets/assets/voice/de/wir-starten-mit-kettlebell-deadlift.mp3", "assets/assets/voice/de/wir-starten-mit-plank.mp3", "assets/assets/voice/de/wir-starten-mit-reverse-lunge.mp3", "assets/assets/voice/de/wir-starten-mit-suitcase-carry.mp3", "assets/assets/voice/de/zuerst-kommt-beidarmiger-swing.mp3", "assets/assets/voice/de/zuerst-kommt-bent-over-row.mp3", "assets/assets/voice/de/zuerst-kommt-floor-press.mp3", "assets/assets/voice/de/zuerst-kommt-glute-bridge.mp3", "assets/assets/voice/de/zuerst-kommt-goblet-squat.mp3", "assets/assets/voice/de/zuerst-kommt-halo.mp3", "assets/assets/voice/de/zuerst-kommt-kettlebell-deadlift.mp3", "assets/assets/voice/de/zuerst-kommt-plank.mp3", "assets/assets/voice/de/zuerst-kommt-reverse-lunge.mp3", "assets/assets/voice/de/zuerst-kommt-suitcase-carry.mp3", "assets/fonts/fallback/Roboto-Regular.ttf", "assets/packages/material_ui/shaders/ink_sparkle.frag", "assets/shaders/ink_sparkle.frag", "assets/shaders/stretch_effect.frag", "canvaskit/canvaskit.js", "canvaskit/canvaskit.wasm", "canvaskit/chromium/canvaskit.js", "canvaskit/chromium/canvaskit.wasm", "favicon.png", "flutter.js", "flutter_bootstrap.js", "icons/Icon-192.png", "icons/Icon-512.png", "icons/Icon-maskable-192.png", "icons/Icon-maskable-512.png", "./", "main.dart.js", "manifest.json", "version.json"];
const PREFIX = 'kettlebell-';

// All files of a version or none: if one fails, the installed version stays.
self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(PREFIX + VERSION);
    await cache.addAll(FILES.map((file) => new Request(file, { cache: 'reload' })));
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith(PREFIX) && name !== PREFIX + VERSION) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});

// Sent by index.html while the app starts, never during a workout.
self.addEventListener('message', (event) => {
  if (event.data === 'use new version') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  // Clips are asked for in pieces, which a cache cannot answer.
  if (request.method !== 'GET' || request.headers.has('range')) return;
  if (new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(PREFIX + VERSION);
    const kept = await cache.match(request.mode === 'navigate' ? './' : request, { ignoreSearch: true });
    return kept ?? fetch(request);
  })());
});
