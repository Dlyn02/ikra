/* iqra · İkra – Holistik Meal ve Tefsir · Çevrimdışı Servis Çalışanı (PWA) · Sürüm 15.2 (çok dilli)
   - Sürüm 9.6: kurulumda yalnız index.html, manifest'ler ve küçük simgeler alınır (ilk açılışta okunacak sureyle yarışmasın);
     açılan sayfa kendi dilini bildirir, arka planda önce o dilin sayfası, sonra o dilin sure paketleri, en son öteki dillerin sayfaları ikişerli indirilir
   - İndirmeler 'no-cache' ile yapılır: tarayıcıda duran dosya değişmemişse sunucu yalnız "değişmedi" (304) der, dosya yeniden inmez
   - audio_xx/ stüdyo ses kayıtları önbelleğe alınmaz ve servis çalışanından geçmez (iOS aralık istekleri) */
const ONBELLEK = 'holistik-meal-v15.2';
const FONT_ONBELLEK = 'holistik-meal-fontlar';
const ONCEDEN = [
  'index.html',
  'manifest.webmanifest',
  'manifest_de.webmanifest',
  'manifest_en.webmanifest',
  'manifest_ru.webmanifest',
  'manifest_fr.webmanifest',
  'manifest_es.webmanifest',
  'icons/apple-touch-icon.png',
  'icons/icon-192.png'
];
const LISTE = {"tr": ["veri/y.json", "veri/p0.json", "veri/meal.json", "veri/p1.json", "veri/p2.json", "veri/p3.json", "veri/p4.json", "veri/p5.json", "veri/p6.json", "veri/p7.json", "veri/p8.json", "veri/p9.json", "veri/p10.json", "veri/p11.json", "veri/p12.json", "veri/p13.json", "veri/p14.json", "veri/p15.json", "veri/p16.json", "veri/p17.json", "veri/p18.json", "veri/p19.json", "veri/p20.json", "veri/p21.json", "veri/p22.json", "veri/p23.json", "veri/p24.json", "veri/p25.json", "veri/p26.json", "veri/p27.json", "veri/p28.json", "veri/p29.json", "veri/p30.json", "veri/p31.json", "veri/p32.json", "veri/p33.json", "veri/p34.json", "veri/p35.json", "veri/p36.json", "veri/p37.json", "veri/p38.json", "veri/p39.json", "veri/p40.json", "veri/p41.json", "veri/p42.json", "veri/p43.json", "veri/p44.json", "veri/p45.json", "veri/p46.json", "veri/p47.json", "veri/p48.json", "veri/p49.json", "veri/p50.json", "veri/p51.json", "veri/p52.json", "veri/p53.json", "veri/p54.json", "veri/p55.json", "veri/p56.json", "veri/p57.json", "veri/p58.json", "veri/p59.json", "veri/p60.json", "veri/p61.json"], "de": ["veri/de/y.json", "veri/de/p0.json", "veri/de/meal.json", "veri/de/p1.json", "veri/de/p2.json", "veri/de/p3.json", "veri/de/p4.json", "veri/de/p5.json", "veri/de/p6.json", "veri/de/p7.json", "veri/de/p8.json", "veri/de/p9.json", "veri/de/p10.json", "veri/de/p11.json", "veri/de/p12.json", "veri/de/p13.json", "veri/de/p14.json", "veri/de/p15.json", "veri/de/p16.json", "veri/de/p17.json", "veri/de/p18.json", "veri/de/p19.json", "veri/de/p20.json", "veri/de/p21.json", "veri/de/p22.json", "veri/de/p23.json", "veri/de/p24.json", "veri/de/p25.json", "veri/de/p26.json", "veri/de/p27.json", "veri/de/p28.json", "veri/de/p29.json", "veri/de/p30.json", "veri/de/p31.json", "veri/de/p32.json", "veri/de/p33.json", "veri/de/p34.json", "veri/de/p35.json", "veri/de/p36.json", "veri/de/p37.json", "veri/de/p38.json", "veri/de/p39.json", "veri/de/p40.json", "veri/de/p41.json", "veri/de/p42.json", "veri/de/p43.json", "veri/de/p44.json", "veri/de/p45.json", "veri/de/p46.json", "veri/de/p47.json", "veri/de/p48.json", "veri/de/p49.json", "veri/de/p50.json", "veri/de/p51.json", "veri/de/p52.json", "veri/de/p53.json", "veri/de/p54.json", "veri/de/p55.json", "veri/de/p56.json", "veri/de/p57.json", "veri/de/p58.json", "veri/de/p59.json", "veri/de/p60.json", "veri/de/p61.json", "veri/de/p62.json", "veri/de/p63.json", "veri/de/p64.json", "veri/de/p65.json"], "en": ["veri/en/y.json", "veri/en/p0.json", "veri/en/meal.json", "veri/en/p1.json", "veri/en/p2.json", "veri/en/p3.json", "veri/en/p4.json", "veri/en/p5.json", "veri/en/p6.json", "veri/en/p7.json", "veri/en/p8.json", "veri/en/p9.json", "veri/en/p10.json", "veri/en/p11.json", "veri/en/p12.json", "veri/en/p13.json", "veri/en/p14.json", "veri/en/p15.json", "veri/en/p16.json", "veri/en/p17.json", "veri/en/p18.json", "veri/en/p19.json", "veri/en/p20.json", "veri/en/p21.json", "veri/en/p22.json", "veri/en/p23.json", "veri/en/p24.json", "veri/en/p25.json", "veri/en/p26.json", "veri/en/p27.json", "veri/en/p28.json", "veri/en/p29.json", "veri/en/p30.json", "veri/en/p31.json", "veri/en/p32.json", "veri/en/p33.json", "veri/en/p34.json", "veri/en/p35.json", "veri/en/p36.json", "veri/en/p37.json", "veri/en/p38.json", "veri/en/p39.json", "veri/en/p40.json", "veri/en/p41.json", "veri/en/p42.json", "veri/en/p43.json", "veri/en/p44.json", "veri/en/p45.json", "veri/en/p46.json", "veri/en/p47.json", "veri/en/p48.json", "veri/en/p49.json", "veri/en/p50.json", "veri/en/p51.json"], "ru": ["veri/ru/y.json", "veri/ru/p0.json", "veri/ru/meal.json", "veri/ru/p1.json", "veri/ru/p2.json", "veri/ru/p3.json", "veri/ru/p4.json", "veri/ru/p5.json", "veri/ru/p6.json", "veri/ru/p7.json", "veri/ru/p8.json", "veri/ru/p9.json", "veri/ru/p10.json", "veri/ru/p11.json", "veri/ru/p12.json", "veri/ru/p13.json", "veri/ru/p14.json", "veri/ru/p15.json", "veri/ru/p16.json", "veri/ru/p17.json", "veri/ru/p18.json", "veri/ru/p19.json", "veri/ru/p20.json", "veri/ru/p21.json", "veri/ru/p22.json", "veri/ru/p23.json", "veri/ru/p24.json", "veri/ru/p25.json", "veri/ru/p26.json", "veri/ru/p27.json", "veri/ru/p28.json", "veri/ru/p29.json", "veri/ru/p30.json", "veri/ru/p31.json", "veri/ru/p32.json", "veri/ru/p33.json", "veri/ru/p34.json", "veri/ru/p35.json", "veri/ru/p36.json", "veri/ru/p37.json", "veri/ru/p38.json", "veri/ru/p39.json", "veri/ru/p40.json", "veri/ru/p41.json", "veri/ru/p42.json", "veri/ru/p43.json", "veri/ru/p44.json", "veri/ru/p45.json", "veri/ru/p46.json", "veri/ru/p47.json", "veri/ru/p48.json", "veri/ru/p49.json", "veri/ru/p50.json", "veri/ru/p51.json", "veri/ru/p52.json", "veri/ru/p53.json", "veri/ru/p54.json", "veri/ru/p55.json", "veri/ru/p56.json", "veri/ru/p57.json", "veri/ru/p58.json", "veri/ru/p59.json", "veri/ru/p60.json", "veri/ru/p61.json", "veri/ru/p62.json", "veri/ru/p63.json", "veri/ru/p64.json", "veri/ru/p65.json", "veri/ru/p66.json", "veri/ru/p67.json", "veri/ru/p68.json", "veri/ru/p69.json", "veri/ru/p70.json", "veri/ru/p71.json", "veri/ru/p72.json", "veri/ru/p73.json", "veri/ru/p74.json", "veri/ru/p75.json", "veri/ru/p76.json", "veri/ru/p77.json", "veri/ru/p78.json", "veri/ru/p79.json", "veri/ru/p80.json", "veri/ru/p81.json", "veri/ru/p82.json", "veri/ru/p83.json", "veri/ru/p84.json", "veri/ru/p85.json", "veri/ru/p86.json", "veri/ru/p87.json", "veri/ru/p88.json", "veri/ru/p89.json", "veri/ru/p90.json", "veri/ru/p91.json", "veri/ru/p92.json", "veri/ru/p93.json", "veri/ru/p94.json"], "fr": ["veri/fr/y.json", "veri/fr/p0.json", "veri/fr/meal.json", "veri/fr/p1.json", "veri/fr/p2.json", "veri/fr/p3.json", "veri/fr/p4.json", "veri/fr/p5.json", "veri/fr/p6.json", "veri/fr/p7.json", "veri/fr/p8.json", "veri/fr/p9.json", "veri/fr/p10.json", "veri/fr/p11.json", "veri/fr/p12.json", "veri/fr/p13.json", "veri/fr/p14.json", "veri/fr/p15.json", "veri/fr/p16.json", "veri/fr/p17.json", "veri/fr/p18.json", "veri/fr/p19.json", "veri/fr/p20.json", "veri/fr/p21.json", "veri/fr/p22.json", "veri/fr/p23.json", "veri/fr/p24.json", "veri/fr/p25.json", "veri/fr/p26.json", "veri/fr/p27.json", "veri/fr/p28.json", "veri/fr/p29.json", "veri/fr/p30.json", "veri/fr/p31.json", "veri/fr/p32.json", "veri/fr/p33.json", "veri/fr/p34.json", "veri/fr/p35.json", "veri/fr/p36.json", "veri/fr/p37.json", "veri/fr/p38.json", "veri/fr/p39.json", "veri/fr/p40.json", "veri/fr/p41.json", "veri/fr/p42.json", "veri/fr/p43.json", "veri/fr/p44.json", "veri/fr/p45.json", "veri/fr/p46.json", "veri/fr/p47.json", "veri/fr/p48.json", "veri/fr/p49.json", "veri/fr/p50.json", "veri/fr/p51.json", "veri/fr/p52.json", "veri/fr/p53.json", "veri/fr/p54.json", "veri/fr/p55.json"], "es": ["veri/es/y.json", "veri/es/p0.json", "veri/es/meal.json", "veri/es/p1.json", "veri/es/p2.json", "veri/es/p3.json", "veri/es/p4.json", "veri/es/p5.json", "veri/es/p6.json", "veri/es/p7.json", "veri/es/p8.json", "veri/es/p9.json", "veri/es/p10.json", "veri/es/p11.json", "veri/es/p12.json", "veri/es/p13.json", "veri/es/p14.json", "veri/es/p15.json", "veri/es/p16.json", "veri/es/p17.json", "veri/es/p18.json", "veri/es/p19.json", "veri/es/p20.json", "veri/es/p21.json", "veri/es/p22.json", "veri/es/p23.json", "veri/es/p24.json", "veri/es/p25.json", "veri/es/p26.json", "veri/es/p27.json", "veri/es/p28.json", "veri/es/p29.json", "veri/es/p30.json", "veri/es/p31.json", "veri/es/p32.json", "veri/es/p33.json", "veri/es/p34.json", "veri/es/p35.json", "veri/es/p36.json", "veri/es/p37.json", "veri/es/p38.json", "veri/es/p39.json", "veri/es/p40.json", "veri/es/p41.json", "veri/es/p42.json", "veri/es/p43.json", "veri/es/p44.json", "veri/es/p45.json", "veri/es/p46.json", "veri/es/p47.json", "veri/es/p48.json", "veri/es/p49.json", "veri/es/p50.json", "veri/es/p51.json", "veri/es/p52.json", "veri/es/p53.json", "veri/es/p54.json"]};
const TOPLAM = {"tr": 62, "de": 66, "en": 52, "ru": 95, "fr": 56, "es": 55};
const SON_EK = ['icons/icon-512.png', 'icons/icon-maskable-512.png'];
const GOOGLE_FONT = true;
const SAYFALAR = { 'de.html': 1, 'en.html': 1, 'ru.html': 1, 'fr.html': 1, 'es.html': 1 };
const DIL_SAYFA = { tr: 'index.html', de: 'de.html', en: 'en.html', ru: 'ru.html', fr: 'fr.html', es: 'es.html' };
const TUM_SAYFA = ['index.html', 'de.html', 'en.html', 'ru.html', 'fr.html', 'es.html', 'diller.html'];

const suruyor = {};
const paketDeseni = dil => dil === 'tr' ? /\/veri\/p\d+\.json/ : new RegExp('/veri/' + dil + '/p\\d+\\.json');

async function durumuBildir(c, dil) {
  try {
    const ks = await c.keys();
    const d = paketDeseni(dil);
    const hazir = ks.filter(r => d.test(r.url)).length;
    const cs = await self.clients.matchAll({ includeUncontrolled: true });
    cs.forEach(cl => cl.postMessage({ type: 'CEVRIMDISI_DURUM', hazir, toplam: TOPLAM[dil], dil }));
  } catch (e) {}
}

async function arkaPlaniTamamla(dil) {
  if (!LISTE[dil] || suruyor[dil]) return;
  suruyor[dil] = true;
  try {
    const c = await caches.open(ONBELLEK);
    const eksik = [];
    const sira = [DIL_SAYFA[dil]].concat(LISTE[dil], TUM_SAYFA.filter(x => x !== DIL_SAYFA[dil]), SON_EK);
    for (const u of sira) {
      if (!(await c.match(u, { ignoreSearch: true }))) eksik.push(u);
    }
    for (let i = 0; i < eksik.length; i += 2) {
      await Promise.all(eksik.slice(i, i + 2).map(async u => {
        try {
          const res = await fetch(new Request(u, { cache: 'no-cache' }));
          if (res && res.ok) await c.put(u, res);
        } catch (e) {}
      }));
      await durumuBildir(c, dil);
    }
    await durumuBildir(c, dil);
  } finally {
    suruyor[dil] = false;
  }
}

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(ONBELLEK)
      .then(c => c.addAll(ONCEDEN.map(u => new Request(u, { cache: 'no-cache' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k.startsWith('holistik-meal-') && k !== ONBELLEK && k !== FONT_ONBELLEK).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', e => {
  if (e.data && e.data.type === 'ONBELLEK_TAMAMLA') {
    e.waitUntil(arkaPlaniTamamla(LISTE[e.data.dil] ? e.data.dil : 'tr'));
  }
});

const zamanli = (p, ms) => new Promise((ok, red) => {
  const t = setTimeout(() => red(new Error('zaman aşımı')), ms);
  p.then(r => { clearTimeout(t); ok(r); }, h => { clearTimeout(t); red(h); });
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin === self.location.origin && /\/audio_[a-z]{2,4}\//.test(u.pathname)) return;

  if (r.mode === 'navigate') {
    const ad = u.pathname.split('/').pop();
    const sayfa = SAYFALAR[ad] ? ad : 'index.html';
    e.respondWith(
      caches.open(ONBELLEK)
        .then(c => c.match(sayfa))
        .then(m => m || zamanli(fetch(r), 15000).then(res => {
          if (res && res.ok && u.origin === self.location.origin) {
            const k = res.clone();
            caches.open(ONBELLEK).then(c => c.put(sayfa, k));
          }
          return res;
        }))
        .catch(() => caches.match(sayfa))
    );
    return;
  }

  if (u.origin === self.location.origin) {
    /* veri/*.json isteklerini sorgu dizesi olmadan önbellekle -> %100 çevrimdışı isabet */
    const cacheKey = /\/veri\//.test(u.pathname) ? u.pathname.replace(/^.*?\/veri\//, 'veri/') : r;
    e.respondWith(
      caches.open(ONBELLEK).then(c =>
        c.match(r, { ignoreSearch: true }).then(m => m || fetch(r).then(res => {
          if (res && res.ok) c.put(cacheKey, res.clone());
          return res;
        }))
      )
    );
    return;
  }

  if (GOOGLE_FONT && (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com')) {
    e.respondWith(
      caches.open(FONT_ONBELLEK).then(c =>
        c.match(r).then(m => m || zamanli(fetch(r), 3500).then(res => {
          if (res && (res.ok || res.type === 'opaque')) c.put(r, res.clone());
          return res;
        }).catch(() => new Response('', { status: 504 })))
      )
    );
  }
});
