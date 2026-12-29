/* iqra · İkra – Holistik Meal ve Tefsir · Çevrimdışı Servis Çalışanı (PWA) · Sürüm 17.3 (çok dilli)
   Sağlamlık kuralları (Sürüm 17.1):
   - Eski sürümün kayıtları, yeni sürüm o telefonda tam inene kadar silinmez; ağ yoksa ya da yavaşsa eski metin açılır.
   - İnen her dosya OZET listesindeki parmak iziyle karşılaştırılır; eski, yarım ya da bozuk dosya saklanmaz.
   - Değişmeyen dosya yeniden indirilmez, eski sürümün kaydından alınır.
   - Yeni sayfa doğru inmeden yeni sürüm kurulmaz; telefondaki sürüm çalışmayı sürdürür.
   - audio_xx/ ses kayıtları önbelleğe alınmaz ve servis çalışanından geçmez (iOS aralık istekleri).
   LISTE, TOPLAM ve OZET ozet.py ile üretilir; elle değiştirilmez. */
const ONBELLEK = 'holistik-meal-v17.3';
const SURUM = ONBELLEK.slice(15);
const DIL_SAYFA = { tr: 'index.html', de: 'de.html', en: 'en.html', ru: 'ru.html', fr: 'fr.html', es: 'es.html' };
const TUM_SAYFA = ['index.html', 'de.html', 'en.html', 'ru.html', 'fr.html', 'es.html', 'diller.html'];
/* Kurulumda alınanlar; eksik kalırsa kurulum durmaz, sonra tamamlanır */
const ONCEDEN = [
  'fontlar/plex-latin.woff2', 'fontlar/literata-latin.woff2', 'fontlar/plex-latin-ext.woff2', 'fontlar/literata-latin-ext.woff2',
  'manifest.webmanifest', 'manifest_de.webmanifest', 'manifest_en.webmanifest', 'manifest_ru.webmanifest', 'manifest_fr.webmanifest', 'manifest_es.webmanifest',
  'icons/apple-touch-icon.png', 'icons/icon-192.png'
];
const SON_EK = ['fontlar/literata-i-latin.woff2', 'fontlar/literata-i-latin-ext.woff2', 'fontlar/plex-cyrillic.woff2', 'fontlar/literata-cyrillic.woff2', 'fontlar/literata-i-cyrillic.woff2',
  'icons/icon-512.png', 'icons/icon-maskable-512.png'];
const LISTE = {"tr":["veri/y.json","veri/p0.json","veri/meal.json","veri/p1.json","veri/p2.json","veri/p3.json","veri/p4.json","veri/p5.json","veri/p6.json","veri/p7.json","veri/p8.json","veri/p9.json","veri/p10.json","veri/p11.json","veri/p12.json","veri/p13.json","veri/p14.json","veri/p15.json","veri/p16.json","veri/p17.json","veri/p18.json","veri/p19.json","veri/p20.json","veri/p21.json","veri/p22.json","veri/p23.json","veri/p24.json","veri/p25.json","veri/p26.json","veri/p27.json","veri/p28.json","veri/p29.json","veri/p30.json","veri/p31.json","veri/p32.json","veri/p33.json","veri/p34.json","veri/p35.json","veri/p36.json","veri/p37.json","veri/p38.json","veri/p39.json","veri/p40.json","veri/p41.json","veri/p42.json","veri/p43.json","veri/p44.json","veri/p45.json","veri/p46.json","veri/p47.json","veri/p48.json","veri/p49.json","veri/p50.json","veri/p51.json","veri/p52.json","veri/p53.json","veri/p54.json","veri/p55.json","veri/p56.json","veri/p57.json","veri/p58.json","veri/p59.json","veri/p60.json","veri/p61.json"],"de":["veri/de/y.json","veri/de/p0.json","veri/de/meal.json","veri/de/p1.json","veri/de/p2.json","veri/de/p3.json","veri/de/p4.json","veri/de/p5.json","veri/de/p6.json","veri/de/p7.json","veri/de/p8.json","veri/de/p9.json","veri/de/p10.json","veri/de/p11.json","veri/de/p12.json","veri/de/p13.json","veri/de/p14.json","veri/de/p15.json","veri/de/p16.json","veri/de/p17.json","veri/de/p18.json","veri/de/p19.json","veri/de/p20.json","veri/de/p21.json","veri/de/p22.json","veri/de/p23.json","veri/de/p24.json","veri/de/p25.json","veri/de/p26.json","veri/de/p27.json","veri/de/p28.json","veri/de/p29.json","veri/de/p30.json","veri/de/p31.json","veri/de/p32.json","veri/de/p33.json","veri/de/p34.json","veri/de/p35.json","veri/de/p36.json","veri/de/p37.json","veri/de/p38.json","veri/de/p39.json","veri/de/p40.json","veri/de/p41.json","veri/de/p42.json","veri/de/p43.json","veri/de/p44.json","veri/de/p45.json","veri/de/p46.json","veri/de/p47.json","veri/de/p48.json","veri/de/p49.json","veri/de/p50.json","veri/de/p51.json","veri/de/p52.json","veri/de/p53.json","veri/de/p54.json","veri/de/p55.json","veri/de/p56.json","veri/de/p57.json","veri/de/p58.json","veri/de/p59.json","veri/de/p60.json","veri/de/p61.json","veri/de/p62.json","veri/de/p63.json","veri/de/p64.json","veri/de/p65.json"],"en":["veri/en/y.json","veri/en/p0.json","veri/en/meal.json","veri/en/p1.json","veri/en/p2.json","veri/en/p3.json","veri/en/p4.json","veri/en/p5.json","veri/en/p6.json","veri/en/p7.json","veri/en/p8.json","veri/en/p9.json","veri/en/p10.json","veri/en/p11.json","veri/en/p12.json","veri/en/p13.json","veri/en/p14.json","veri/en/p15.json","veri/en/p16.json","veri/en/p17.json","veri/en/p18.json","veri/en/p19.json","veri/en/p20.json","veri/en/p21.json","veri/en/p22.json","veri/en/p23.json","veri/en/p24.json","veri/en/p25.json","veri/en/p26.json","veri/en/p27.json","veri/en/p28.json","veri/en/p29.json","veri/en/p30.json","veri/en/p31.json","veri/en/p32.json","veri/en/p33.json","veri/en/p34.json","veri/en/p35.json","veri/en/p36.json","veri/en/p37.json","veri/en/p38.json","veri/en/p39.json","veri/en/p40.json","veri/en/p41.json","veri/en/p42.json","veri/en/p43.json","veri/en/p44.json","veri/en/p45.json","veri/en/p46.json","veri/en/p47.json","veri/en/p48.json","veri/en/p49.json","veri/en/p50.json","veri/en/p51.json"],"ru":["veri/ru/y.json","veri/ru/p0.json","veri/ru/meal.json","veri/ru/p1.json","veri/ru/p2.json","veri/ru/p3.json","veri/ru/p4.json","veri/ru/p5.json","veri/ru/p6.json","veri/ru/p7.json","veri/ru/p8.json","veri/ru/p9.json","veri/ru/p10.json","veri/ru/p11.json","veri/ru/p12.json","veri/ru/p13.json","veri/ru/p14.json","veri/ru/p15.json","veri/ru/p16.json","veri/ru/p17.json","veri/ru/p18.json","veri/ru/p19.json","veri/ru/p20.json","veri/ru/p21.json","veri/ru/p22.json","veri/ru/p23.json","veri/ru/p24.json","veri/ru/p25.json","veri/ru/p26.json","veri/ru/p27.json","veri/ru/p28.json","veri/ru/p29.json","veri/ru/p30.json","veri/ru/p31.json","veri/ru/p32.json","veri/ru/p33.json","veri/ru/p34.json","veri/ru/p35.json","veri/ru/p36.json","veri/ru/p37.json","veri/ru/p38.json","veri/ru/p39.json","veri/ru/p40.json","veri/ru/p41.json","veri/ru/p42.json","veri/ru/p43.json","veri/ru/p44.json","veri/ru/p45.json","veri/ru/p46.json","veri/ru/p47.json","veri/ru/p48.json","veri/ru/p49.json","veri/ru/p50.json","veri/ru/p51.json","veri/ru/p52.json","veri/ru/p53.json","veri/ru/p54.json","veri/ru/p55.json","veri/ru/p56.json","veri/ru/p57.json","veri/ru/p58.json","veri/ru/p59.json","veri/ru/p60.json","veri/ru/p61.json","veri/ru/p62.json","veri/ru/p63.json","veri/ru/p64.json","veri/ru/p65.json","veri/ru/p66.json","veri/ru/p67.json","veri/ru/p68.json","veri/ru/p69.json","veri/ru/p70.json","veri/ru/p71.json","veri/ru/p72.json","veri/ru/p73.json","veri/ru/p74.json","veri/ru/p75.json","veri/ru/p76.json","veri/ru/p77.json","veri/ru/p78.json","veri/ru/p79.json","veri/ru/p80.json","veri/ru/p81.json","veri/ru/p82.json","veri/ru/p83.json","veri/ru/p84.json","veri/ru/p85.json","veri/ru/p86.json","veri/ru/p87.json","veri/ru/p88.json","veri/ru/p89.json","veri/ru/p90.json","veri/ru/p91.json","veri/ru/p92.json","veri/ru/p93.json","veri/ru/p94.json"],"fr":["veri/fr/y.json","veri/fr/p0.json","veri/fr/meal.json","veri/fr/p1.json","veri/fr/p2.json","veri/fr/p3.json","veri/fr/p4.json","veri/fr/p5.json","veri/fr/p6.json","veri/fr/p7.json","veri/fr/p8.json","veri/fr/p9.json","veri/fr/p10.json","veri/fr/p11.json","veri/fr/p12.json","veri/fr/p13.json","veri/fr/p14.json","veri/fr/p15.json","veri/fr/p16.json","veri/fr/p17.json","veri/fr/p18.json","veri/fr/p19.json","veri/fr/p20.json","veri/fr/p21.json","veri/fr/p22.json","veri/fr/p23.json","veri/fr/p24.json","veri/fr/p25.json","veri/fr/p26.json","veri/fr/p27.json","veri/fr/p28.json","veri/fr/p29.json","veri/fr/p30.json","veri/fr/p31.json","veri/fr/p32.json","veri/fr/p33.json","veri/fr/p34.json","veri/fr/p35.json","veri/fr/p36.json","veri/fr/p37.json","veri/fr/p38.json","veri/fr/p39.json","veri/fr/p40.json","veri/fr/p41.json","veri/fr/p42.json","veri/fr/p43.json","veri/fr/p44.json","veri/fr/p45.json","veri/fr/p46.json","veri/fr/p47.json","veri/fr/p48.json","veri/fr/p49.json","veri/fr/p50.json","veri/fr/p51.json","veri/fr/p52.json","veri/fr/p53.json","veri/fr/p54.json","veri/fr/p55.json"],"es":["veri/es/y.json","veri/es/p0.json","veri/es/meal.json","veri/es/p1.json","veri/es/p2.json","veri/es/p3.json","veri/es/p4.json","veri/es/p5.json","veri/es/p6.json","veri/es/p7.json","veri/es/p8.json","veri/es/p9.json","veri/es/p10.json","veri/es/p11.json","veri/es/p12.json","veri/es/p13.json","veri/es/p14.json","veri/es/p15.json","veri/es/p16.json","veri/es/p17.json","veri/es/p18.json","veri/es/p19.json","veri/es/p20.json","veri/es/p21.json","veri/es/p22.json","veri/es/p23.json","veri/es/p24.json","veri/es/p25.json","veri/es/p26.json","veri/es/p27.json","veri/es/p28.json","veri/es/p29.json","veri/es/p30.json","veri/es/p31.json","veri/es/p32.json","veri/es/p33.json","veri/es/p34.json","veri/es/p35.json","veri/es/p36.json","veri/es/p37.json","veri/es/p38.json","veri/es/p39.json","veri/es/p40.json","veri/es/p41.json","veri/es/p42.json","veri/es/p43.json","veri/es/p44.json","veri/es/p45.json","veri/es/p46.json","veri/es/p47.json","veri/es/p48.json","veri/es/p49.json","veri/es/p50.json","veri/es/p51.json","veri/es/p52.json","veri/es/p53.json","veri/es/p54.json"]};
const TOPLAM = {"tr":62,"de":66,"en":52,"ru":95,"fr":56,"es":55};
const OZET = {"veri/y.json":"4596d0919edf","veri/p0.json":"b6f89abc195c","veri/meal.json":"447a9407cc53","veri/p1.json":"ecb88df4b358","veri/p2.json":"c5004df5f5c9","veri/p3.json":"2dc447d78d32","veri/p4.json":"3e10f6bd1ca4","veri/p5.json":"ebe3b256b08c","veri/p6.json":"f2fc720a6f95","veri/p7.json":"54911cb06bda","veri/p8.json":"ba42fdbe21a2","veri/p9.json":"c8fb48efebc9","veri/p10.json":"146b9ecc2282","veri/p11.json":"23bfa8d8b31e","veri/p12.json":"384dacb2b32c","veri/p13.json":"7cedaf324bef","veri/p14.json":"c00de0487cfb","veri/p15.json":"f234c8af9d63","veri/p16.json":"5625986ecc54","veri/p17.json":"200e1dbc1fee","veri/p18.json":"7043b7ba8106","veri/p19.json":"b1a7ab6a5bbb","veri/p20.json":"e35726862995","veri/p21.json":"02eaf52e8571","veri/p22.json":"f31b3f12a2bb","veri/p23.json":"967043a87d45","veri/p24.json":"48ca789e6dc6","veri/p25.json":"86afbc09cbca","veri/p26.json":"3ff0072a3fbb","veri/p27.json":"d066bf73ee85","veri/p28.json":"c6168d70f1d6","veri/p29.json":"556ac0ceafe5","veri/p30.json":"1c17f2044a57","veri/p31.json":"dcb98c618a58","veri/p32.json":"4f74bf5d768d","veri/p33.json":"e8a08c565b18","veri/p34.json":"be0fb32ba997","veri/p35.json":"3cd7e936edf4","veri/p36.json":"e37d6ebb8e99","veri/p37.json":"e80893e0a56b","veri/p38.json":"a88d5866fbf8","veri/p39.json":"fb6b55f96c24","veri/p40.json":"2ab3ef9e7cb0","veri/p41.json":"18f9af59261b","veri/p42.json":"bf6dd3cba0f5","veri/p43.json":"c12f56daaf96","veri/p44.json":"9f2c9b92a250","veri/p45.json":"ce1553cdc3cf","veri/p46.json":"c0c1bd0068b2","veri/p47.json":"08457960a4f0","veri/p48.json":"ef4c1f3b304c","veri/p49.json":"1c6e645d1bf7","veri/p50.json":"84746df9b388","veri/p51.json":"1e3617391343","veri/p52.json":"35d1897dbce5","veri/p53.json":"553c01e1550a","veri/p54.json":"bf3f02f9a293","veri/p55.json":"a2ecca272c40","veri/p56.json":"3b08e0f1f1f7","veri/p57.json":"dfc4993fb8d6","veri/p58.json":"b59ea984eef0","veri/p59.json":"536332c34552","veri/p60.json":"4de974cbfa4f","veri/p61.json":"61d838940897","veri/de/y.json":"4f53cda18c2b","veri/de/p0.json":"8ca510173ce5","veri/de/meal.json":"7ccf1731678c","veri/de/p1.json":"e67e6dc450ea","veri/de/p2.json":"4060c9adf35b","veri/de/p3.json":"eea91502d812","veri/de/p4.json":"07d227edca17","veri/de/p5.json":"e816d601d39e","veri/de/p6.json":"e8a0313d36c3","veri/de/p7.json":"8b5d02c727db","veri/de/p8.json":"884892862864","veri/de/p9.json":"0901ce87db50","veri/de/p10.json":"ab575dd0703f","veri/de/p11.json":"a6e8a9fde860","veri/de/p12.json":"9ba8f6b29133","veri/de/p13.json":"738835e2e21a","veri/de/p14.json":"220a7be983df","veri/de/p15.json":"dcb6b2fb4489","veri/de/p16.json":"5101ea933989","veri/de/p17.json":"07ecf7018d4b","veri/de/p18.json":"3a21a82dca81","veri/de/p19.json":"56514f425667","veri/de/p20.json":"68e569a8de32","veri/de/p21.json":"bb372b0dc393","veri/de/p22.json":"23f2c0f16179","veri/de/p23.json":"c72f43531d00","veri/de/p24.json":"d71254618e48","veri/de/p25.json":"1f04e9e85c1e","veri/de/p26.json":"cfc36016d75b","veri/de/p27.json":"4818abed2ce4","veri/de/p28.json":"f64b44e47b4c","veri/de/p29.json":"351c5839f89a","veri/de/p30.json":"a352931025e7","veri/de/p31.json":"331779565a9a","veri/de/p32.json":"c68417fe0e1e","veri/de/p33.json":"41b862db6bf5","veri/de/p34.json":"af24d1f95f71","veri/de/p35.json":"d9b2fc7fc958","veri/de/p36.json":"e1faf4cf30d3","veri/de/p37.json":"16614dc1b583","veri/de/p38.json":"91ebea1327b5","veri/de/p39.json":"7200f5cfb318","veri/de/p40.json":"888d23aba40c","veri/de/p41.json":"42ce64bdcf0c","veri/de/p42.json":"3ce8af304e99","veri/de/p43.json":"a263fdc72bd4","veri/de/p44.json":"5184a9956184","veri/de/p45.json":"e4d99df7b75d","veri/de/p46.json":"5a21a94ca375","veri/de/p47.json":"198d423c4fdb","veri/de/p48.json":"05607f45c24e","veri/de/p49.json":"ab2d829cb76b","veri/de/p50.json":"e887e9c072c0","veri/de/p51.json":"163dcc035204","veri/de/p52.json":"c470ceca46a7","veri/de/p53.json":"1d3dd4953c56","veri/de/p54.json":"25b69ce0cced","veri/de/p55.json":"7528b7e0cd72","veri/de/p56.json":"e0324c4239a0","veri/de/p57.json":"3cf7a850198f","veri/de/p58.json":"f1e4dd0e6e3a","veri/de/p59.json":"a0d8c5fcd3af","veri/de/p60.json":"050ed2117391","veri/de/p61.json":"fa7a99d1e8e6","veri/de/p62.json":"bf1712e369b5","veri/de/p63.json":"7f8957799f7c","veri/de/p64.json":"2eec41eeca9c","veri/de/p65.json":"8cdbe4f97a8c","veri/en/y.json":"4f53cda18c2b","veri/en/p0.json":"7d1b020af3f0","veri/en/meal.json":"f7d5142fd877","veri/en/p1.json":"b3926bb4ef55","veri/en/p2.json":"dadb261a7564","veri/en/p3.json":"f4968a750b41","veri/en/p4.json":"3492471cef85","veri/en/p5.json":"45b1d5acd61c","veri/en/p6.json":"ed2bc5cfcb21","veri/en/p7.json":"9010910efc2a","veri/en/p8.json":"df7d1beb757a","veri/en/p9.json":"6a23524e39b3","veri/en/p10.json":"cf0c8cfe6dbd","veri/en/p11.json":"2f96a6271e39","veri/en/p12.json":"27355051a72f","veri/en/p13.json":"8a5ae9ac9af1","veri/en/p14.json":"bb0a4c65b9ff","veri/en/p15.json":"f49086f9a2f5","veri/en/p16.json":"48506f4dfbff","veri/en/p17.json":"c3f932274634","veri/en/p18.json":"ce2da3c1631e","veri/en/p19.json":"9601cf76b2d7","veri/en/p20.json":"1a9522513132","veri/en/p21.json":"1cd4de9d9b43","veri/en/p22.json":"fa3e3522856e","veri/en/p23.json":"58b68f692595","veri/en/p24.json":"4fd66e5ab596","veri/en/p25.json":"4897f4a7ac5c","veri/en/p26.json":"fa3ba46c8cf1","veri/en/p27.json":"14f9bc3f6da0","veri/en/p28.json":"e07e31bdda4b","veri/en/p29.json":"dc27578d811f","veri/en/p30.json":"26bd3ec34dd8","veri/en/p31.json":"fca1be2f094c","veri/en/p32.json":"da6898103d25","veri/en/p33.json":"09b62a47271e","veri/en/p34.json":"95259521966c","veri/en/p35.json":"9821b7589995","veri/en/p36.json":"4e937d8d69b4","veri/en/p37.json":"6f931a230755","veri/en/p38.json":"7c06b9163b58","veri/en/p39.json":"ff42dd8d5fc9","veri/en/p40.json":"005cbd99b418","veri/en/p41.json":"1d03cd39bb1f","veri/en/p42.json":"5d5e014316a6","veri/en/p43.json":"97fe9c0a631d","veri/en/p44.json":"0b272ee2270e","veri/en/p45.json":"8b33aed0ebc2","veri/en/p46.json":"4a3b578967b4","veri/en/p47.json":"355ea9ef36e4","veri/en/p48.json":"bcc82bc0aeb8","veri/en/p49.json":"4e74e1542367","veri/en/p50.json":"bd9b3ac9b633","veri/en/p51.json":"a0954d417b9c","veri/ru/y.json":"4f53cda18c2b","veri/ru/p0.json":"b229b4c3fb3d","veri/ru/meal.json":"3b3bafe57517","veri/ru/p1.json":"54df5b44fc81","veri/ru/p2.json":"79c9f315219c","veri/ru/p3.json":"2488a72add13","veri/ru/p4.json":"b01867f5f125","veri/ru/p5.json":"8b730fbda083","veri/ru/p6.json":"7c57a7ab0cf1","veri/ru/p7.json":"38b7253ccaef","veri/ru/p8.json":"c2ae7ee95f90","veri/ru/p9.json":"0b834fc4973c","veri/ru/p10.json":"71bc18ce4800","veri/ru/p11.json":"07eaf28cbb79","veri/ru/p12.json":"a8a90354baad","veri/ru/p13.json":"ea11580d6730","veri/ru/p14.json":"733b4bfde402","veri/ru/p15.json":"9eca622d172e","veri/ru/p16.json":"b6093d2ee27b","veri/ru/p17.json":"68a5a8991693","veri/ru/p18.json":"cbeb0c29a86d","veri/ru/p19.json":"7d354f090648","veri/ru/p20.json":"6e7fbb14691a","veri/ru/p21.json":"a53f29b52b97","veri/ru/p22.json":"b8b793ea71fe","veri/ru/p23.json":"97d4fc3d8ab0","veri/ru/p24.json":"582c41340529","veri/ru/p25.json":"55141eb1adcc","veri/ru/p26.json":"c829a8d3545b","veri/ru/p27.json":"3037605d1ef8","veri/ru/p28.json":"bb1d46492a5e","veri/ru/p29.json":"e20230eb6a0a","veri/ru/p30.json":"5ae9d98e106a","veri/ru/p31.json":"b5bcb536d1ba","veri/ru/p32.json":"ace372eba52b","veri/ru/p33.json":"f621f7569ff2","veri/ru/p34.json":"ee307a071cec","veri/ru/p35.json":"dac6fcdf3bda","veri/ru/p36.json":"0f460a04d33a","veri/ru/p37.json":"36393cf1b848","veri/ru/p38.json":"4478fa152935","veri/ru/p39.json":"f5a7bb6ae412","veri/ru/p40.json":"6ade33d35626","veri/ru/p41.json":"85ca96103d2a","veri/ru/p42.json":"7bf51188b17b","veri/ru/p43.json":"058f138d96a5","veri/ru/p44.json":"2579205082dc","veri/ru/p45.json":"d12a6bec8dfb","veri/ru/p46.json":"5b307985fe86","veri/ru/p47.json":"3b545ee457a1","veri/ru/p48.json":"2e002d7bc9ab","veri/ru/p49.json":"92343916fbc7","veri/ru/p50.json":"54eaf0c1045b","veri/ru/p51.json":"aa566feaacb1","veri/ru/p52.json":"853966a72658","veri/ru/p53.json":"4f5f6c545d97","veri/ru/p54.json":"7df83f918e98","veri/ru/p55.json":"60ff00e41111","veri/ru/p56.json":"1d82cf3887b6","veri/ru/p57.json":"c0253d67076e","veri/ru/p58.json":"6df3a842369e","veri/ru/p59.json":"07be67e8d62c","veri/ru/p60.json":"379f0880a11c","veri/ru/p61.json":"316aa1719c5f","veri/ru/p62.json":"85fab075e74a","veri/ru/p63.json":"7387855bccee","veri/ru/p64.json":"269610bf7a86","veri/ru/p65.json":"f9990a8ff5c5","veri/ru/p66.json":"6d668d96e0ea","veri/ru/p67.json":"1ba80735d5d0","veri/ru/p68.json":"d4447a8cde13","veri/ru/p69.json":"62e549774dfc","veri/ru/p70.json":"d9a0f8b28751","veri/ru/p71.json":"dbec14fdad7c","veri/ru/p72.json":"a5b6ce0df9cd","veri/ru/p73.json":"6793a9c4b216","veri/ru/p74.json":"cf18696144d7","veri/ru/p75.json":"11f26cf521a3","veri/ru/p76.json":"141c779ab1b0","veri/ru/p77.json":"3f66939ab0c8","veri/ru/p78.json":"31ea1a183a60","veri/ru/p79.json":"416d94d56941","veri/ru/p80.json":"92e3915b6234","veri/ru/p81.json":"f47e842819f3","veri/ru/p82.json":"0982cd61eec7","veri/ru/p83.json":"0674e4cd3367","veri/ru/p84.json":"ebf2eabdd369","veri/ru/p85.json":"d2c9c3c1ca1c","veri/ru/p86.json":"a74446db7400","veri/ru/p87.json":"296f660f013b","veri/ru/p88.json":"e7ea1435d391","veri/ru/p89.json":"e887dd6140b6","veri/ru/p90.json":"dede3e41505f","veri/ru/p91.json":"7544a3d7ece2","veri/ru/p92.json":"88d9b57640dd","veri/ru/p93.json":"7fe607f7ea0f","veri/ru/p94.json":"8f57c1bfa15a","veri/fr/y.json":"4f53cda18c2b","veri/fr/p0.json":"20960b9de466","veri/fr/meal.json":"8735bd15d2f5","veri/fr/p1.json":"ccee6d2416b9","veri/fr/p2.json":"a2dfd5326cc4","veri/fr/p3.json":"01ee86560ddb","veri/fr/p4.json":"8287c3894992","veri/fr/p5.json":"00ae8c5287e5","veri/fr/p6.json":"0dd4ebf7b374","veri/fr/p7.json":"2c625444b019","veri/fr/p8.json":"4b8235af6cb4","veri/fr/p9.json":"3042e6715db9","veri/fr/p10.json":"8615b99a8451","veri/fr/p11.json":"3ba12174b18e","veri/fr/p12.json":"571ef032e883","veri/fr/p13.json":"ca782c3a9d24","veri/fr/p14.json":"40f7de2b822a","veri/fr/p15.json":"cac0365bcd43","veri/fr/p16.json":"f931a371b297","veri/fr/p17.json":"b9e8e27f2066","veri/fr/p18.json":"5919175ccd2b","veri/fr/p19.json":"1ae3f9e3c7f0","veri/fr/p20.json":"5fc410cf934d","veri/fr/p21.json":"6c1f4bead424","veri/fr/p22.json":"4cbc1e27b79b","veri/fr/p23.json":"1fe11508db53","veri/fr/p24.json":"77c93613b000","veri/fr/p25.json":"ba3570ba21b4","veri/fr/p26.json":"38a2cb098bc7","veri/fr/p27.json":"9884c00a3305","veri/fr/p28.json":"1ec9c29ddb19","veri/fr/p29.json":"ee2afe5106d6","veri/fr/p30.json":"a3b5765861eb","veri/fr/p31.json":"116b848ce760","veri/fr/p32.json":"9067aa919668","veri/fr/p33.json":"0f6237843a7c","veri/fr/p34.json":"6ac4288c27b6","veri/fr/p35.json":"7f00b9d7a92d","veri/fr/p36.json":"00ffe6bbc126","veri/fr/p37.json":"5f93a3bdce35","veri/fr/p38.json":"7acd7dadc9cb","veri/fr/p39.json":"d439b54c5254","veri/fr/p40.json":"82d6e80e6f06","veri/fr/p41.json":"4dad09a372a8","veri/fr/p42.json":"bedb2e4daa83","veri/fr/p43.json":"cee235c688d6","veri/fr/p44.json":"3d490be81fe1","veri/fr/p45.json":"ec78cce194bb","veri/fr/p46.json":"30fb272783ec","veri/fr/p47.json":"1748db20408b","veri/fr/p48.json":"eea757aa0aa0","veri/fr/p49.json":"390e47ae3bdc","veri/fr/p50.json":"7a52735abddd","veri/fr/p51.json":"7b9ccb75a618","veri/fr/p52.json":"453f77c8ef22","veri/fr/p53.json":"f5e059491912","veri/fr/p54.json":"efa2df2e4b8e","veri/fr/p55.json":"1d3fb519eafd","veri/es/y.json":"4f53cda18c2b","veri/es/p0.json":"eb74b49696fc","veri/es/meal.json":"4b972596912d","veri/es/p1.json":"e50140da6a1f","veri/es/p2.json":"cd776ecbcd15","veri/es/p3.json":"2660d68fbf5a","veri/es/p4.json":"db85a9d0ea08","veri/es/p5.json":"4f5ed6045bef","veri/es/p6.json":"ab3bea21a03a","veri/es/p7.json":"4ce35aabd442","veri/es/p8.json":"371026f1b738","veri/es/p9.json":"034211553370","veri/es/p10.json":"d00a920374c0","veri/es/p11.json":"9633f9f13f81","veri/es/p12.json":"1e69d341a8ec","veri/es/p13.json":"6e30a1972c04","veri/es/p14.json":"347c7f482f7d","veri/es/p15.json":"e542784a04a4","veri/es/p16.json":"11dd48d7b640","veri/es/p17.json":"29ea78755dc4","veri/es/p18.json":"0d364604370b","veri/es/p19.json":"56b1832def01","veri/es/p20.json":"3706d4b72cc6","veri/es/p21.json":"33f41e1958e9","veri/es/p22.json":"cf70d75e8c01","veri/es/p23.json":"9483c25b7e28","veri/es/p24.json":"66a745b85cd5","veri/es/p25.json":"060978c6bf78","veri/es/p26.json":"eab551e61e28","veri/es/p27.json":"d6d1613306ec","veri/es/p28.json":"a72c25bc57c1","veri/es/p29.json":"f5a75b8bf35d","veri/es/p30.json":"e8006e0925ee","veri/es/p31.json":"4eb9775bf503","veri/es/p32.json":"29a66e5ce637","veri/es/p33.json":"964d0dd7f62a","veri/es/p34.json":"e070fd0a7c55","veri/es/p35.json":"4de195527300","veri/es/p36.json":"a9826b38f5ff","veri/es/p37.json":"282d5c09afd3","veri/es/p38.json":"3bc56926c520","veri/es/p39.json":"eaee22e02368","veri/es/p40.json":"02c7ad2fc543","veri/es/p41.json":"a82d5f657e0e","veri/es/p42.json":"11fa84a055b6","veri/es/p43.json":"09a4d5147378","veri/es/p44.json":"fc3e5a33f7a0","veri/es/p45.json":"f9608c7b3183","veri/es/p46.json":"e60f9ebeeb13","veri/es/p47.json":"8c26819cc1eb","veri/es/p48.json":"a29320a46957","veri/es/p49.json":"6f46f23dbbad","veri/es/p50.json":"78c669cf8506","veri/es/p51.json":"2fc3d6d4ed41","veri/es/p52.json":"33676ade4b1c","veri/es/p53.json":"22ae201ddce1","veri/es/p54.json":"eaf5f22d579b","fontlar/plex-latin.woff2":"056e4e2459f5","fontlar/literata-latin.woff2":"33b49c485e21","fontlar/plex-latin-ext.woff2":"ae1d854fefa1","fontlar/literata-latin-ext.woff2":"3f1abb335494","manifest.webmanifest":"1f34fdad43dd","manifest_de.webmanifest":"b3589fd9f593","manifest_en.webmanifest":"30148a962892","manifest_ru.webmanifest":"173e38a842ae","manifest_fr.webmanifest":"7a4e74fcddaf","manifest_es.webmanifest":"2faef36a3e31","icons/apple-touch-icon.png":"8629ce59abed","icons/icon-192.png":"a97d877bd57b","fontlar/literata-i-latin.woff2":"8552d197eb02","fontlar/literata-i-latin-ext.woff2":"4b65b11f6918","fontlar/plex-cyrillic.woff2":"5bac72520e0a","fontlar/literata-cyrillic.woff2":"c0963cb295d7","fontlar/literata-i-cyrillic.woff2":"2faee8eb8df5","icons/icon-512.png":"e6ad1426d4c2","icons/icon-maskable-512.png":"50a976adc025"};

const BILINEN = new Set([].concat(ONCEDEN, SON_EK, TUM_SAYFA, ...Object.values(LISTE)));
const goreli = url => new URL(url).pathname.slice(new URL(self.registration.scope).pathname.length) || 'index.html';
const paketDeseni = dil => dil === 'tr' ? /\/veri\/p\d+\.json/ : new RegExp('/veri/' + dil + '/p\\d+\\.json');
const bekle = ms => new Promise(ok => setTimeout(ok, ms));
const zamanli = (p, ms) => new Promise((ok, red) => {
  const t = setTimeout(() => red(new Error('zaman aşımı')), ms);
  p.then(r => { clearTimeout(t); ok(r); }, h => { clearTimeout(t); red(h); });
});
const yanit = (d, ek) => new Response(d.b, { status: 200, headers: Object.assign({ 'content-type': d.tur }, ek) });

/* ---------- Ağdan alma ve denetleme ---------- */
async function agdanAl(u) {
  const kes = new AbortController();
  try {
    const r = await zamanli(fetch(u, { cache: 'no-cache', signal: kes.signal }), 20000);
    if (!r.ok) throw new Error('' + r.status);
    const tur = r.headers.get('content-type') || 'application/octet-stream';
    if (!r.body || !r.body.getReader) return { b: new Uint8Array(await zamanli(r.arrayBuffer(), 90000)), tur };
    const o = r.body.getReader(), par = []; let n = 0;
    for (;;) {                                   // yavaş ağda beklenir, 15 saniye hiç veri gelmezse bırakılır
      const { done, value } = await zamanli(o.read(), 15000);
      if (done) break; par.push(value); n += value.length;
    }
    const b = new Uint8Array(n); n = 0; for (const p of par) { b.set(p, n); n += p.length; }
    return { b, tur };
  } catch (h) { kes.abort(); throw h; }
}
async function dogruMu(u, b) {
  if (/\.html$/.test(u)) {
    const t = new TextDecoder().decode(b);
    return /<\/html>\s*$/.test(t) && (u === 'diller.html' || t.includes('"surum": "' + SURUM + '"'));
  }
  if (!OZET[u]) return true;
  const h = new Uint8Array(await crypto.subtle.digest('SHA-256', b));
  return Array.from(h.subarray(0, 6), x => x.toString(16).padStart(2, '0')).join('') === OZET[u];
}

/* ---------- Eski sürümlerin kayıtları ---------- */
async function eskiler() {
  const no = k => k.slice(15).split('.').map(Number);
  const ks = (await caches.keys()).filter(k => /^holistik-meal-v[\d.]+$/.test(k) && k !== ONBELLEK);
  ks.sort((a, b) => { const x = no(a), y = no(b); return (y[0] - x[0]) || ((y[1] || 0) - (x[1] || 0)); });
  return ks;
}
async function eskiKopya(u) {
  for (const k of await eskiler()) { const m = await (await caches.open(k)).match(u); if (m) return m; }
  return null;
}
async function koy(c, u, d) {
  try { await c.put(u, yanit(d)); return true; } catch (h) {}
  /* depo dolu: yenisi kaydedilmiş dosyaların eski hâlleri yer açar */
  for (const k of await eskiler()) {
    const e = await caches.open(k);
    for (const r of await e.keys()) if (goreli(r.url) === u || await c.match(goreli(r.url))) await e.delete(r);
  }
  for (const ms of [0, 1500]) {
    await bekle(ms); try { await c.put(u, yanit(d)); return true; } catch (h) {}
  }
  return false;
}

/* Dosyayı doğrulanmış hâliyle verir: önce eski sürümün kaydındaki aynı dosya, yoksa ağ */
async function getir(u) {
  if (OZET[u]) for (const k of await eskiler()) {
    const m = await (await caches.open(k)).match(u); if (!m) continue;
    const b = new Uint8Array(await m.arrayBuffer());
    if (await dogruMu(u, b)) return { b, tur: m.headers.get('content-type') || 'application/json' };
  }
  const d = await agdanAl(u);
  if (await dogruMu(u, d.b)) return d;
  const h = new Error('dosya bu sürümün dosyası değil: ' + u); h.dosya = d; throw h;
}
const AKIS = new Map();                          // aynı dosya aynı anda iki kez indirilmez
function yerlestir(u) {
  if (!AKIS.has(u)) AKIS.set(u, (async () => {
    const d = await getir(u); const oldu = await koy(await caches.open(ONBELLEK), u, d);
    return Object.assign(d, { oldu });
  })().finally(() => AKIS.delete(u)));
  return AKIS.get(u);
}

/* ---------- Arka planda tamamlama ---------- */
const suruyor = {};
async function durumuBildir(c, dil) {
  try {
    const d = paketDeseni(dil), hazir = (await c.keys()).filter(r => d.test(r.url)).length;
    const cs = await self.clients.matchAll({ includeUncontrolled: true });
    cs.forEach(cl => cl.postMessage({ type: 'CEVRIMDISI_DURUM', hazir, toplam: TOPLAM[dil], dil }));
  } catch (e) {}
}
async function arkaPlaniTamamla(dil) {
  if (!LISTE[dil] || suruyor[dil]) return;
  suruyor[dil] = true;
  try {
    const c = await caches.open(ONBELLEK), eksik = [];
    for (const u of [DIL_SAYFA[dil]].concat(ONCEDEN, LISTE[dil], TUM_SAYFA.filter(x => x !== DIL_SAYFA[dil]), SON_EK)) if (!(await c.match(u))) eksik.push(u);
    let hata = 0;
    for (let i = 0; i < eksik.length && hata < 4; i += 2) {   // ağ yoksa boşuna denemez; internet gelince sayfa yeniden ister
      await Promise.all(eksik.slice(i, i + 2).map(u => yerlestir(u).then(d => { if (!d.oldu) hata++; }, () => { hata++; })));
      await durumuBildir(c, dil);
    }
    await durumuBildir(c, dil);
    if (!hata) await eskileriBosalt(c);
  } finally { suruyor[dil] = false; }
}
/* Eski sürümde kayıtlı ne varsa (öteki diller de) yeni sürüme geçince eski kayıt silinir */
async function eskileriBosalt(c) {
  let hata = 0;
  for (const k of await eskiler()) {
    const once = hata;
    for (const r of await (await caches.open(k)).keys()) {
      const u = goreli(r.url);
      if (hata > 3) return;
      if (BILINEN.has(u) && !(await c.match(u))) await yerlestir(u).then(d => { if (!d.oldu) hata++; }, () => { hata++; });
    }
    if (hata === once) await caches.delete(k);
  }
  if (!hata) await caches.delete('holistik-meal-fontlar');
}

/* ---------- Kurulum ---------- */
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    /* Açık duran sayfanın dili ve ana sayfa doğru sürümle inmeden kurulum bitmez */
    const acik = (await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).map(x => goreli(x.url)).filter(u => TUM_SAYFA.includes(u));
    const sayfalar = [...new Set(['index.html'].concat(acik))];
    const inen = await Promise.all(sayfalar.map(getir));
    const c = await caches.open(ONBELLEK);
    for (let i = 0; i < sayfalar.length; i++) if (!(await koy(c, sayfalar[i], inen[i]))) { await caches.delete(ONBELLEK); throw new Error('depo dolu'); }
    await Promise.all(ONCEDEN.map(u => yerlestir(u).catch(() => {})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil(self.clients.claim().then(async () => {
    /* Güncellemede açık duran sayfanın dili hemen arkada inmeye başlar; uygulama yeniden açılınca her şey hazırdır (kurulum bunu beklemez) */
    if (!(await eskiler()).length) return;
    const acik = (await self.clients.matchAll({ type: 'window' })).map(x => goreli(x.url));
    for (const d of Object.keys(DIL_SAYFA)) if (acik.includes(DIL_SAYFA[d])) arkaPlaniTamamla(d).catch(() => {});
  }));
});
self.addEventListener('message', e => {
  if (e.data && e.data.type === 'ONBELLEK_TAMAMLA') e.waitUntil(arkaPlaniTamamla(LISTE[e.data.dil] ? e.data.dil : 'tr'));
});

/* ---------- İstekler ---------- */
/* Kayıtta varsa hemen verilir. Yoksa indirilir; eski kopya varsa ağ en çok bir buçuk saniye beklenir, sonra eski kopya açılır (indirme arkada sürer) */
async function ver(e, u, istenen, yenile) {
  const c = await caches.open(ONBELLEK);
  if (istenen && istenen !== SURUM) {            // açık kalmış başka sürüm sayfası önce kendi sürümünün metnini arar
    const k = 'holistik-meal-v' + istenen, m = (await caches.has(k)) && await (await caches.open(k)).match(u); if (m) return m;
  }
  if (yenile) await c.delete(u); else { const m = await c.match(u); if (m) return m; }
  const is = yerlestir(u); e.waitUntil(is.catch(() => {}));
  const m = await eskiKopya(u);
  if (!m) return is.then(d => yanit(d), h => { if (h.dosya && okunur(u, h.dosya.b)) return yanit(h.dosya, { 'x-ikra-eski': '1' }); throw h; });
  const eski = async () => yanit({ b: await m.arrayBuffer(), tur: m.headers.get('content-type') || 'application/json' }, { 'x-ikra-eski': '1' });
  return Promise.race([is.then(d => yanit(d)), bekle(1500)]).then(r => r || eski(), eski);
}
/* Sunucu bir süre eski dosya verebilir: tamsa gösterilir ama saklanmaz */
function okunur(u, b) {
  try { const t = new TextDecoder().decode(b); if (/\.html$/.test(u)) return /<\/html>\s*$/.test(t); JSON.parse(t); return true; } catch (h) { return false; }
}
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const a = new URL(r.url);
  if (a.origin !== self.location.origin || !r.url.startsWith(self.registration.scope) || /\/audio_[a-z]{2,4}\//.test(a.pathname)) return;
  const u = goreli(r.url);
  if (r.mode === 'navigate') { e.respondWith(ver(e, TUM_SAYFA.includes(u) ? u : 'index.html')); return; }
  if (BILINEN.has(u)) e.respondWith(ver(e, u, a.searchParams.get('v'), a.searchParams.has('yenile')));
});
