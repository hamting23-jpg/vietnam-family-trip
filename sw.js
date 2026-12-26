/* 2027 휴가 여행 초이스 (하노이·하롱베이 + 치앙마이 + 이탈리아 + 이탈리아 2 남부·경유) — 최소 서비스워커 (오프라인에서도 여행 페이지·회화 열기) */
var CACHE = 'tripchoice2027-v3';
var CORE = [
  './',
  './index.html',
  './manifest.json',
  './assets/hero-vietnam.jpg',
  './assets/hero-vietnam-mobile.jpg',
  './assets/hero-chiangmai.jpg',
  './assets/hero-chiangmai-mobile.jpg',
  './assets/hero-italy.jpg',
  './assets/hero-italy-mobile.jpg',
  './assets/hero-italy2.jpg',
  './assets/hero-italy2-mobile.jpg',
  './assets/bg-pattern.jpg',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/favicon-32.png',
  './assets/spots/hoan-khiem-lake.jpg',
  './assets/spots/ngoc-son-temple.jpg',
  './assets/spots/st-joseph-cathedral.jpg',
  './assets/spots/train-street.jpg',
  './assets/spots/water-puppet.jpg',
  './assets/spots/lotte-sky.jpg',
  './assets/spots/temple-of-literature.jpg',
  './assets/spots/ho-chi-minh-mausoleum.jpg',
  './assets/spots/thang-long-citadel.jpg',
  './assets/spots/halong-bay.jpg',
  './assets/spots/trang-an.jpg',
  './assets/spots/tran-quoc-pagoda.jpg',
  './assets/spots-cnx/doi-suthep.jpg',
  './assets/spots-cnx/doi-inthanon.jpg',
  './assets/spots-cnx/elephant-nature-park.jpg',
  './assets/spots-cnx/night-safari.jpg',
  './assets/spots-cnx/chiang-mai-zoo.jpg',
  './assets/spots-cnx/wat-chedi-luang.jpg',
  './assets/spots-cnx/tha-phae-gate.jpg',
  './assets/spots-cnx/wat-phra-singh.jpg',
  './assets/spots-cnx/nimman.jpg',
  './assets/spots-cnx/night-bazaar.jpg',
  './assets/spots-cnx/warorot.jpg',
  './assets/spots-cnx/huay-tung-tao.jpg',
  './assets/spots-ita/colosseum.jpg',
  './assets/spots-ita/roman-forum.jpg',
  './assets/spots-ita/vatican-museums.jpg',
  './assets/spots-ita/st-peters.jpg',
  './assets/spots-ita/pantheon.jpg',
  './assets/spots-ita/trevi-fountain.jpg',
  './assets/spots-ita/florence-duomo.jpg',
  './assets/spots-ita/accademia-david.jpg',
  './assets/spots-ita/uffizi.jpg',
  './assets/spots-ita/pisa-tower.jpg',
  './assets/spots-ita/st-marks-basilica.jpg',
  './assets/spots-ita/doges-palace.jpg',
  './assets/spots-ita2/colosseum.jpg',
  './assets/spots-ita2/roman-forum.jpg',
  './assets/spots-ita2/vatican-sistine.jpg',
  './assets/spots-ita2/st-peters.jpg',
  './assets/spots-ita2/pantheon.jpg',
  './assets/spots-ita2/pompeii.jpg',
  './assets/spots-ita2/vesuvius.jpg',
  './assets/spots-ita2/sorrento.jpg',
  './assets/spots-ita2/positano.jpg',
  './assets/spots-ita2/amalfi.jpg',
  './assets/spots-ita2/capri.jpg',
  './assets/spots-ita2/naples.jpg'
];

self.addEventListener('install', function (event) {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return Promise.all(CORE.map(function (url) {
        return cache.add(new Request(url, { cache: 'reload' })).catch(function () {});
      }));
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k !== CACHE) return caches.delete(k);
        return null;
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;

  var url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return; // 지도 타일·CDN은 그대로 네트워크로

  // 페이지 이동: 네트워크 우선, 실패하면 캐시된 index.html
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put('./index.html', copy); }).catch(function () {});
        return res;
      }).catch(function () {
        return caches.match('./index.html').then(function (hit) {
          return hit || caches.match('./') || new Response('오프라인 상태입니다. 잠시 후 다시 열어 주세요.', {
            status: 503,
            headers: { 'Content-Type': 'text/plain; charset=utf-8' }
          });
        });
      })
    );
    return;
  }

  // 그 외 같은 주소 자원: 캐시 우선 + 뒤에서 갱신
  event.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && res.ok && res.type === 'basic') {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); }).catch(function () {});
        }
        return res;
      });
    })
  );
});
