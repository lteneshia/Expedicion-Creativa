const CACHE_NAME = 'excavacion-cache-v15';

const CORE_ASSETS = [
  './', './index.html', './theme.css', './manifest.json',
  './crest.png', './app_icon.png', './header_foliage.png', './splash_bg.png',
  './levels.js?v=2', './levels_more.js', './speedmatch.js',
  './vocab_data.js', './vocab_extra.js', './vocab_dictionary.js',
  './vocab_encyclopedia.js', './verbs_extra.js', './vocab_1000_pack.js',
  './vocab_conversation_mega.js', './vocab_clean_rebuild.js',
  './charts_lab.js', './academia.js?v=4', './tutor.js', './builder.js',
  './studio.js?v=10', './stage3d.js?v=2', './directors_cut.js',
  './directors_cut_tiers23.js', './movie_quiz.js', './launch_polish.js?v=2',
  './games.js', './field_tools.js', './digsite.js', './translator.js',
  './encyclopedia.js', './games_extra.js', './drills_extra.js',
  './streak.js?v=3', './decor.js?v=2'
];

const VIDEO_ASSETS = [
  './vid_jungle_walk.mp4', './vid_fossil_dig.mp4', './vid_spino.mp4',
  './vid_trex.mp4', './vid_triceratops.mp4', './vid_pterodactyl.mp4',
  './vid_volcano.mp4', './vid_storm.mp4', './vid_night_camp.mp4',
  './vid_museum_lab.mp4', './vid_robot.mp4', './vid_knight.mp4',
  './vid_crystals.mp4', './vid_ufo.mp4', './vid_celebration.mp4'
];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled([...CORE_ASSETS, ...VIDEO_ASSETS].map((url) => cache.add(url)))
    )
  );
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});


async function respondWithRange(request, cachedResponse) {
  const rangeHeader = request.headers.get('range');
  if (!rangeHeader) return cachedResponse;

  const buf = await cachedResponse.arrayBuffer();
  const bytes = /^bytes\=(\d+)\-(\d+)?$/g.exec(rangeHeader);
  if (!bytes) return cachedResponse;

  const start = Number(bytes[1]);
  const end = bytes[2] ? Number(bytes[2]) : buf.byteLength - 1;
  const sliced = buf.slice(start, end + 1);

  return new Response(sliced, {
    status: 206,
    statusText: 'Partial Content',
    headers: [
      ['Content-Type', cachedResponse.headers.get('Content-Type') || 'video/mp4'],
      ['Content-Range', `bytes ${start}-${end}/${buf.byteLength}`],
      ['Content-Length', String(sliced.byteLength)]
    ]
  });
}

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cached = await cache.match(e.request.url, { ignoreSearch: true });
      if (cached) return respondWithRange(e.request, cached);
      try {
        const fresh = await fetch(e.request);
        if (fresh && fresh.status === 200) cache.put(e.request.url, fresh.clone());
        return fresh;
      } catch (err) {
        return cached;
      }
    })
  );
});
