{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = { get(k){ try { return localStorage.getItem(k); } catch(e){ return null; } }, set(k,v){ try { localStorage.setItem(k,v); } catch(e){} } };

/* ---------- i18n ---------- */
const EN = {
  'nav.about':'About','nav.studio':'Apps','nav.projects':'Projects','nav.skills':'Skills','nav.journey':'Journey','nav.contact':'Contact',
  'hero.status':'Open to new projects and job opportunities','hero.hi':"Hi, I'm",
  'hero.lead':"I'm a computer engineer. With <b>Flutter</b> and <b>Dart</b> I build fast, polished, AI-powered mobile apps for <b>Android</b> and <b>iOS</b> from a single codebase.",
  'hero.cta1':'See my apps','hero.cta2':'Get in touch','hero.meta':'📍 Türkiye · Computer Engineer',
  'about.kicker':'About','about.title':'From idea to the store, with one codebase.',
  'about.p1':"I'm a computer engineer focused on mobile: with Flutter I build apps that run with the same quality on both Android and iOS. I enjoy working across every layer of an app — from UI design and local databases to authentication and cloud servers.",
  'about.p2':'My biggest project is <b>Nur Çeşmesi</b>: an AI-powered Q&A app built on a RAG architecture, with its server live 24/7 in the cloud. It is currently going through the Google Play release process.',
  'about.p3':'I also built <b>Sinevo</b>, a cinematic movie discovery app, and <b>QueazyApp</b>, a vocabulary learning app.',
  'stats.apps':'Mobile apps','stats.platforms':'Platforms: Android & iOS','stats.codebase':'Codebase','stats.server':'Server running in the cloud',
  'studio.kicker':'App Studio','studio.title':'Play with the phone, tour the apps.','studio.sub':'Pick an app; the screens change on their own. You can also use the dots or the arrow keys.',
  'nur.tag':'// AI · RAG · cloud','nur.desc':'An AI-powered mobile app that answers questions in plain, clear language, using the Risale-i Nur collection as its knowledge source.',
  'nur.l1':'RAG architecture: text indexing, semantic search, LLM integration','nur.l2':'Read · Ask · Mütalaa: offline reader, photo Q&A, voice chat','nur.l3':'Quran audio: reciter choice and offline downloads','nur.l4':'Server live 24/7 on Oracle Cloud','nur.soon':'Google Play · coming soon',
  'nur.s.ask':'Ask','nur.s.read':'Read','nur.s.q1':'What is faith? Can you explain it simply?','nur.s.a1':'Faith is the heart recognising and affirming God. Think of it as a light: when you look at the universe, it lets you see meaning and wisdom in everything…','nur.s.q2':'Could you give an example?','nur.s.ph':'Ask a question…','nur.s.offline':'Offline reader','nur.s.dict':'Dictionary','nur.s.dictx':'Tap a word to see its meaning instantly.','nur.s.voice':'Voice chat','nur.s.listen':'Listening…',
  'sin.tag':'// cinematic UI · movie discovery','sin.desc':'"Pick your film, live the moment." A movie discovery experience with a dark, cinematic, premium design.',
  'sin.l1':'Discover, search, trending and movie detail screens','sin.l2':'Favorites, watchlist and ratings','sin.l3':'Login & register: form validation, SHA-256 password hashing','sin.l4':'Reusable widgets and a central theme system',
  'sin.s.slogan':'Pick Your Film, Live the Moment.','sin.s.trend':'🔥 Trending','sin.s.movie':'Midnight Screening','sin.s.genre':'Thriller','sin.s.watch':'+ Watchlist','sin.s.popular':'Popular','sin.s.welcome':'Welcome back','sin.s.pw':'Password','sin.s.login':'Log In','sin.s.hash':'🔒 Your password is protected with SHA-256',
  'qz.tag':'// learn · test · remember','qz.desc':'A simple, handy mobile app for memorising vocabulary quickly and effectively.',
  'qz.l1':'Create your own word lists','qz.l2':'Flashcards and multiple-choice quiz mode','qz.l3':'All data stored on-device with SQLite','qz.l4':'Light, clean and fast interface',
  'qz.s.lists':'My Lists','qz.s.l1':'English · Basics','qz.s.c1':'42 words','qz.s.l2':'Exam Vocabulary','qz.s.c2':'120 words','qz.s.l3':'German · Travel','qz.s.c3':'25 words','qz.s.cards':'Flashcards','qz.s.mean':'a happy accident','qz.s.tap':'Flip the card · 7 / 42','qz.s.test':'Quiz','qz.s.o1':'rare','qz.s.o2':'plentiful','qz.s.o3':'tired','qz.s.o4':'fast','qz.s.score':'Correct: 8 / 10',
  'ui.details':'Details','ui.more':'Open details →',
  'projects.kicker':'Projects','projects.title':'My mobile work','projects.sub':'Each one built with Flutter, for Android and iOS from a single codebase.',
  'tag.live':'● Live server','tag.dev':'◐ In development','tag.done':'✓ Completed',
  'card.nur':'AI-powered Q&A, offline reader, voice chat and a Quran audio player.','card.sin':'A cinematic movie discovery app: trends, favorites, watchlist, ratings.','card.qz':'Vocabulary learning with word lists, flashcards and multiple-choice quizzes.',
  'skills.kicker':'Skills','skills.title':'Tools I use','sk.mobile':'Mobile','sk.mobilex':'My core expertise. Two platforms from one codebase.','sk.data':'Data & Integration','sk.auth':'Authentication','sk.ai':'AI & Backend','sk.arch':'Architecture & Practices','sk.a1':'Feature-based structure','sk.a2':'Reusable widgets','sk.a3':'Service layer','sk.a4':'Form validation','sk.tools':'Tools',
  'journey.kicker':'Journey','journey.title':'So far',
  'j1.when':'2026 · now','j1.t':'Nur Çeşmesi · Founder & Developer','j1.p':'Flutter mobile app, RAG infrastructure and a 24/7 cloud server. Google Play developer account opened; release in progress.',
  'j2.t':'Sinevo','j2.p':'A dark, cinematic design language; an authentication flow and a reusable widget architecture.',
  'j3.t':'QueazyApp','j3.p':'My first Flutter app — local storage with SQLite, flashcards and quizzes.',
  'j4.when':'Education','j4.t':'Computer Engineering · Batman University','j4.p':'Foundations in software engineering, database systems and algorithms.',
  'contact.kicker':'Contact','contact.title':"Let's build an app together.",'contact.sub':'Write to me about jobs, internships or projects. Click the address to copy it.','contact.mail':'Send an email',
  'footer':'Made with Flutter-blue ♥ and plenty of tea','toast.copied':'E-mail copied ✓'
};
const TR = {};
$$('[data-i18n]').forEach(el => { TR[el.dataset.i18n] = el.innerHTML; });
TR['toast.copied'] = 'E-posta kopyalandı ✓';
const ROLES = {
  tr:['Flutter Developer','Android & iOS uygulamaları','Yapay zekâ destekli mobil','Bilgisayar Mühendisi'],
  en:['Flutter Developer','Android & iOS apps','AI-powered mobile','Computer Engineer']
};
let lang = root.lang === 'en' ? 'en' : 'tr';
const t = k => (lang === 'en' ? EN : TR)[k] ?? TR[k] ?? '';
function applyLang(){
  root.lang = lang;
  $$('[data-i18n]').forEach(el => { const v = t(el.dataset.i18n); if (v) el.innerHTML = v; });
  store.set('fy-lang', lang);
  typer.reset();
  if (!$('#modal').hidden && currentModal) openModal(currentModal);
}
$('#langBtn').addEventListener('click', () => { lang = lang === 'tr' ? 'en' : 'tr'; applyLang(); });

/* ---------- theme ---------- */
$('#themeBtn').addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next; store.set('fy-theme', next);
});

/* ---------- nav ---------- */
const nav = $('#nav'), links = $('#navLinks'), menuBtn = $('#menuBtn');
menuBtn.addEventListener('click', () => { const o = links.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', o); });
$$('#navLinks a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
const progress = $('.progress');
function onScroll(){
  const h = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
  nav.classList.toggle('scrolled', scrollY > 20);
}
addEventListener('scroll', onScroll, { passive:true }); onScroll();
const secObs = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) $$('#navLinks a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin:'-45% 0px -50% 0px' });
$$('main section[id]').forEach(s => secObs.observe(s));

/* ---------- cursor glow ---------- */
const glow = $('.glow');
if (matchMedia('(pointer:fine)').matches && !reduce) {
  addEventListener('pointermove', e => { glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px'; }, { passive:true });
} else glow.style.display = 'none';

/* ---------- typed role ---------- */
const typer = (() => {
  const el = $('#typed'); let i = 0, j = 0, del = false, timer;
  function tick(){
    const words = ROLES[lang]; const w = words[i % words.length];
    el.textContent = w.slice(0, j);
    if (!del && j < w.length) { j++; timer = setTimeout(tick, 70); }
    else if (!del) { del = true; timer = setTimeout(tick, 1600); }
    else if (j > 0) { j--; timer = setTimeout(tick, 35); }
    else { del = false; i++; timer = setTimeout(tick, 300); }
  }
  return { start(){ if (reduce) { el.textContent = ROLES[lang][0]; return; } tick(); }, reset(){ clearTimeout(timer); i = 0; j = 0; del = false; this.start(); } };
})();
typer.start();

/* ---------- hero field (Flutter-blue constellation) ---------- */
const cv = $('#field'), ctx = cv.getContext('2d');
let W = 0, H = 0, pts = [], mouse = { x:-999, y:-999 };
function size(){
  const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
  W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; ctx.setTransform(d,0,0,d,0,0);
  const n = Math.round(Math.min(90, W * H / 16000));
  pts = Array.from({ length:n }, () => ({ x:Math.random()*W, y:Math.random()*H, vx:(Math.random()-.5)*.35, vy:(Math.random()-.5)*.35, r:Math.random()*1.6+.6 }));
}
const fieldRO = new ResizeObserver(size); fieldRO.observe(cv);
$('.hero').addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
$('.hero').addEventListener('pointerleave', () => { mouse.x = mouse.y = -999; });
let heroVisible = true;
const heroObs = new IntersectionObserver(es => { heroVisible = es[0].isIntersecting; }); heroObs.observe($('.hero'));
function draw(){
  if (heroVisible) {
    ctx.clearRect(0,0,W,H);
    const light = root.dataset.theme === 'light';
    const dot = light ? '2,86,155' : '71,197,251';
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
      const dx = p.x - mouse.x, dy = p.y - mouse.y, dm = Math.hypot(dx, dy);
      if (dm < 120) { p.x += dx / dm * 1.2; p.y += dy / dm * 1.2; }
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fillStyle = `rgba(${dot},.7)`; ctx.fill();
    }
    for (let a = 0; a < pts.length; a++) for (let b = a + 1; b < pts.length; b++) {
      const d = Math.hypot(pts[a].x - pts[b].x, pts[a].y - pts[b].y);
      if (d < 120) { ctx.strokeStyle = `rgba(${dot},${(1 - d/120) * .22})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(pts[a].x, pts[a].y); ctx.lineTo(pts[b].x, pts[b].y); ctx.stroke(); }
    }
  }
  requestAnimationFrame(draw);
}
if (!reduce) requestAnimationFrame(draw); else size();

/* ---------- reveal + counters ---------- */
const revObs = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in'); revObs.unobserve(e.target);
  $$('[data-count]', e.target).forEach(countUp);
}), { threshold:.12 });
$$('.reveal').forEach(el => revObs.observe(el));
function countUp(el){
  const end = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now(), dur = 1200;
  const step = now => { const k = Math.min(1, (now - t0) / dur); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + suf; if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}

/* ---------- portrait tilt ---------- */
const portrait = $('#portrait');
if (matchMedia('(pointer:fine)').matches && !reduce) {
  portrait.addEventListener('pointermove', e => { const r = portrait.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; portrait.querySelector('img').style.transform = `perspective(800px) rotateY(${x*8}deg) rotateX(${-y*8}deg)`; });
  portrait.addEventListener('pointerleave', () => { portrait.querySelector('img').style.transform = ''; });
}

/* ---------- app studio ---------- */
const studio = $('#studio'), dotsEl = $('#dots');
const CHIPS = {
  nur:['☾ RAG + LLM','☁️ Oracle Cloud 7/24','🎙 Sesli sohbet'],
  sinevo:['🎬 Sinematik UI','🔒 SHA-256','❤️ Favoriler'],
  queazy:['🧠 Kelime kartları','💾 SQLite','✅ Test modu']
};
const CHIPS_EN = { nur:['☾ RAG + LLM','☁️ Oracle Cloud 24/7','🎙 Voice chat'], sinevo:['🎬 Cinematic UI','🔒 SHA-256','❤️ Favorites'], queazy:['🧠 Flashcards','💾 SQLite','✅ Quiz mode'] };
let app = 'nur', idx = 0, auto;
function screens(){ return $$(`.app-screens[data-for="${app}"] .scr`); }
function show(i){
  const s = screens(); idx = (i + s.length) % s.length;
  s.forEach((el, k) => el.classList.toggle('active', k === idx));
  $$('button', dotsEl).forEach((d, k) => d.classList.toggle('on', k === idx));
}
function buildDots(){
  dotsEl.innerHTML = screens().map((_, k) => `<button aria-label="${k+1}"></button>`).join('');
  $$('button', dotsEl).forEach((d, k) => d.addEventListener('click', () => { show(k); restart(); }));
}
function setApp(a){
  app = a; studio.dataset.app = a;
  $$('.app-tab').forEach(b => { const on = b.dataset.app === a; b.classList.toggle('active', on); b.setAttribute('aria-selected', on); });
  $$('.info').forEach(el => el.hidden = el.dataset.for !== a);
  $$('.app-screens').forEach(el => el.hidden = el.dataset.for !== a);
  const c = (lang === 'en' ? CHIPS_EN : CHIPS)[a];
  ['#chip1','#chip2','#chip3'].forEach((id, k) => { $(id).textContent = c[k]; });
  buildDots(); show(0); restart();
}
function restart(){ clearInterval(auto); if (!reduce) auto = setInterval(() => show(idx + 1), 3800); }
$$('.app-tab').forEach(b => b.addEventListener('click', () => setApp(b.dataset.app)));
addEventListener('keydown', e => {
  if (!$('#modal').hidden) { if (e.key === 'Escape') closeModal(); return; }
  const r = studio.getBoundingClientRect();
  if (r.top < innerHeight * .6 && r.bottom > innerHeight * .4) {
    if (e.key === 'ArrowRight') { show(idx + 1); restart(); }
    if (e.key === 'ArrowLeft') { show(idx - 1); restart(); }
  }
});
const phone = $('#phone');
let sx = null;
phone.addEventListener('pointerdown', e => { sx = e.clientX; });
phone.addEventListener('pointerup', e => { if (sx === null) return; const d = e.clientX - sx; if (Math.abs(d) > 40) { show(idx + (d < 0 ? 1 : -1)); restart(); } sx = null; });
if (matchMedia('(pointer:fine)').matches && !reduce) {
  phone.addEventListener('pointermove', e => { const r = phone.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; phone.style.transform = `perspective(1000px) rotateY(${x*10}deg) rotateX(${-y*8}deg)`; });
  phone.addEventListener('pointerleave', () => { phone.style.transform = ''; });
}
const studioObs = new IntersectionObserver(es => { if (es[0].isIntersecting) restart(); else clearInterval(auto); });
studioObs.observe(studio);
setApp('nur');
$('#langBtn').addEventListener('click', () => setApp(app));

/* ---------- project cards: spotlight + tilt ---------- */
$$('.card').forEach(c => {
  c.addEventListener('pointermove', e => {
    const r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    c.style.setProperty('--mx', x + 'px'); c.style.setProperty('--my', y + 'px');
    if (!reduce) c.style.transform = `perspective(900px) rotateY(${(x / r.width - .5) * 6}deg) rotateX(${-(y / r.height - .5) * 6}deg)`;
  });
  c.addEventListener('pointerleave', () => { c.style.transform = ''; });
  c.tabIndex = 0;
  c.addEventListener('keydown', e => { if (e.key === 'Enter') openModal(c.dataset.modal); });
});

/* ---------- modal ---------- */
const MODAL = {
  nur:{ icon:'<span class="card-ico nur-ico">☾</span>', title:'Nur Çeşmesi',
    tr:{ sub:'Yapay zekâ destekli İslami soru-cevap uygulaması · Flutter, Android & iOS',
      a:['Risale-i Nur külliyatını bilgi kaynağı olarak kullanır; fikirleri okuyup anlamakta zorlanan biri için sade bir dille açıklar.','RAG mimarisi: metinler indekslenir, soruya en uygun pasajlar semantik aramayla bulunur ve LLM ile cevaba dönüştürülür.','Python backend, Oracle Cloud üzerinde 7/24 çalışır; uygulama kişisel bilgisayardan bağımsızdır.'],
      b:['Oku: internetsiz çalışan okuyucu ve lügat','Sor: metinle ya da fotoğrafla soru sorma','Mütalaa: doğal sesli sesli sohbet','Kur\'an: kâri seçimi ve çevrimdışı indirme'],
      h1:'Nasıl çalışıyor?', h2:'Bölümler', note:'Durum: Google Play yayın süreci devam ediyor. Kullanılan metinler için hak sahiplerinden izin alınmıştır.' },
    en:{ sub:'AI-powered Islamic Q&A app · Flutter, Android & iOS',
      a:['Uses the Risale-i Nur collection as its knowledge source and explains ideas in plain language for readers who find them hard.','RAG architecture: texts are indexed, the most relevant passages are found with semantic search and turned into an answer by an LLM.','A Python backend runs 24/7 on Oracle Cloud, independent of any personal computer.'],
      b:['Read: offline reader with dictionary','Ask: ask with text or a photo','Mütalaa: natural-sounding voice chat','Quran: reciter choice and offline downloads'],
      h1:'How it works', h2:'Sections', note:'Status: Google Play release in progress. Permission was obtained from the rights holders for the texts used.' } },
  sinevo:{ icon:'<img class="card-ico" src="assets/sinevo-mark.png" alt="">', title:'Sinevo', link:'https://github.com/Furkn17/sinevo',
    tr:{ sub:'"Filmini Seç, Anını Yaşa." · Film keşif uygulaması · Flutter',
      a:['Karanlık, sinematik, minimal ve premium bir tasarım dili; siyah ve kırmızı tonlar.','Başlıklarda Bebas Neue, içerikte Montserrat ile net bir görsel hiyerarşi.','Merkezi tema (renkler, yazı stilleri) ve yeniden kullanılabilir widget\'lar: film kartı, tür rozeti, buton, metin alanı.'],
      b:['Açılış, giriş ve kayıt ekranları; form doğrulama ve şifre görünürlüğü','Şifreler SHA-256 ile hash\'lenir, düz metin saklanmaz','Keşfet, arama, trend ve film detay ekranları','Favoriler, izleme listesi, puanlama, bildirimler ve ayarlar'],
      h1:'Tasarım', h2:'Özellikler', note:'Durum: geliştirme devam ediyor.' },
    en:{ sub:'"Pick your film, live the moment." · Movie discovery app · Flutter',
      a:['A dark, cinematic, minimal and premium design language in black and red.','Bebas Neue for headings and Montserrat for content create a clear visual hierarchy.','A central theme (colors, text styles) and reusable widgets: movie card, genre badge, button, text field.'],
      b:['Splash, login and register screens with form validation and password visibility','Passwords hashed with SHA-256, never stored in plain text','Discover, search, trending and movie detail screens','Favorites, watchlist, ratings, notifications and settings'],
      h1:'Design', h2:'Features', note:'Status: in development.' } },
  queazy:{ icon:'<img class="card-ico" src="assets/queazy-icon.png" alt="">', title:'QueazyApp', link:'https://github.com/Furkn17/QueazyApp',
    tr:{ sub:'Kelime ezberleme uygulaması · Flutter · SQLite',
      a:['Kelimeleri kalıcı olarak öğrenmek isteyenler için sade ve hızlı bir arayüz.','Tüm listeler ve kelimeler sqflite ile cihazda, yerel SQLite veritabanında saklanır; internet gerekmez.'],
      b:['Kendi kelime listelerini oluşturma','Liste içine kelime ekleme','Kelime kartlarıyla çalışma','Çoktan seçmeli test modu'],
      h1:'Fikir', h2:'Özellikler', note:'Durum: tamamlandı.' },
    en:{ sub:'Vocabulary learning app · Flutter · SQLite',
      a:['A clean, fast interface for people who want to learn words for good.','All lists and words are stored on-device in a local SQLite database via sqflite; no internet needed.'],
      b:['Create your own word lists','Add words to each list','Study with flashcards','Multiple-choice quiz mode'],
      h1:'Idea', h2:'Features', note:'Status: completed.' } }
};
const modal = $('#modal'), body = $('#modalBody'); let currentModal = null, lastFocus = null;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
function openModal(key){
  const m = MODAL[key]; if (!m) return; const d = m[lang]; currentModal = key;
  body.innerHTML = `<div class="modal-head">${m.icon}<h3>${esc(m.title)}</h3></div><p class="sub">${esc(d.sub)}</p>
    <h4>${esc(d.h1)}</h4><ul>${d.a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
    <h4>${esc(d.h2)}</h4><ul>${d.b.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
    <p class="sub" style="margin-top:20px">${esc(d.note)}</p>
    ${m.link ? `<div class="cta"><a class="btn primary" href="${m.link}" target="_blank" rel="noopener">GitHub →</a></div>` : ''}`;
  if (modal.hidden) { lastFocus = document.activeElement; modal.hidden = false; document.body.style.overflow = 'hidden'; $('.modal-close').focus(); }
}
function closeModal(){ modal.hidden = true; document.body.style.overflow = ''; currentModal = null; if (lastFocus) lastFocus.focus(); }
$$('[data-modal]').forEach(el => el.addEventListener('click', () => openModal(el.dataset.modal)));
$$('[data-close]').forEach(el => el.addEventListener('click', closeModal));

/* ---------- copy email + toast ---------- */
const toast = $('#toast'); let tt;
function say(msg){ toast.textContent = msg; toast.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('show'), 2200); }
$$('[data-copy]').forEach(b => b.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(b.dataset.copy); say(t('toast.copied')); }
  catch(e){ say(b.dataset.copy); }
}));

/* ---------- magnetic buttons ---------- */
if (matchMedia('(pointer:fine)').matches && !reduce) {
  $$('.magnetic').forEach(b => {
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width/2) * .18}px,${(e.clientY - r.top - r.height/2) * .25}px)`; });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });
}

$('#year').textContent = new Date().getFullYear();
if (lang === 'en') applyLang();
}
