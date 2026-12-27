import { eras, sources } from './data.js';

const root = document.documentElement;
const BASE = new URL('../../', import.meta.url).href;
const store = {
  get(k, d) { try { return localStorage.getItem(k) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch {} }
};

/* ---------- language ---------- */
export function setLang(lang) {
  root.setAttribute('data-lang', lang);
  root.setAttribute('lang', lang);
  root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  store.set('mh-lang', lang);
  document.querySelectorAll('[data-lang-btn]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.langBtn === lang)));
  document.dispatchEvent(new CustomEvent('mh:lang', { detail: lang }));
}
const startLang = store.get('mh-lang', 'ar');
setLang(startLang);

/* ---------- mode ---------- */
export function setMode(mode) {
  document.body.setAttribute('data-mode', mode);
  store.set('mh-mode', mode);
  document.querySelectorAll('[data-mode-btn]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.modeBtn === mode)));
  document.querySelectorAll('[data-mode-label]').forEach(el => {
    el.textContent = mode === 'kid'
      ? (root.dataset.lang === 'en' ? 'Little explorer' : 'مستكشف صغير')
      : (root.dataset.lang === 'en' ? 'Researcher' : 'باحث');
  });
  document.dispatchEvent(new CustomEvent('mh:mode', { detail: mode }));
}
const startMode = store.get('mh-mode', 'kid');
setMode(startMode);

document.addEventListener('click', e => {
  const l = e.target.closest('[data-lang-btn]');
  if (l) { setLang(l.dataset.langBtn); return; }
  const m = e.target.closest('[data-mode-btn]');
  if (m) { setMode(m.dataset.modeBtn); return; }
});
document.addEventListener('mh:lang', () => setMode(document.body.dataset.mode || 'kid'));

/* ---------- reveal ---------- */
const io = new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
}), { rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ---------- hero parallax ---------- */
const heroImg = document.querySelector('[data-parallax]');
if (heroImg && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let tx = 0, ty = 0, cx = 0, cy = 0, raf = null;
  const tick = () => {
    cx += (tx - cx) * 0.06; cy += (ty - cy) * 0.06;
    heroImg.style.setProperty('--px', cx.toFixed(3));
    heroImg.style.setProperty('--py', cy.toFixed(3));
    raf = (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002) ? requestAnimationFrame(tick) : null;
  };
  const move = (x, y) => { tx = x; ty = y; if (!raf) raf = requestAnimationFrame(tick); };
  window.addEventListener('pointermove', e => {
    move((e.clientX / innerWidth - 0.5) * 2, (e.clientY / innerHeight - 0.5) * 2);
  }, { passive: true });
  window.addEventListener('deviceorientation', e => {
    if (e.gamma == null) return;
    move(Math.max(-1, Math.min(1, e.gamma / 30)), Math.max(-1, Math.min(1, (e.beta - 45) / 40)));
  }, { passive: true });
}

/* ---------- 3D lazy load ---------- */
const stage = document.querySelector('[data-stage3d]');
if (stage) {
  const small = matchMedia('(max-width: 820px)').matches;
  const saveData = navigator.connection && navigator.connection.saveData;
  const load = async () => {
    stage.querySelector('.stage3d__load')?.remove();
    const fb = stage.querySelector('.stage3d__fallback'); if (fb) fb.style.display = 'none';
    try {
      const mod = await import('./scene3d.js');
      mod.mount(stage);
    } catch (err) {
      stage.insertAdjacentHTML('beforeend', '<img class="stage3d__fallback" src="${BASE}assets/img/giza-air-1600.jpg" alt="">');
    }
  };
  if (!small && !saveData) {
    const io2 = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) { io2.disconnect(); load(); }
    }), { rootMargin: '200px' });
    io2.observe(stage);
  } else {
    const btn = stage.querySelector('button');
    if (btn) btn.addEventListener('click', load);
    else load();
  }
}

/* ---------- eras render ---------- */
function creditLine(e, lang) {
  return `<div class="era__credit">${lang === 'ar' ? 'صورة' : 'Photo'}: ${e.credit} · <a href="https://commons.wikimedia.org" rel="noopener" target="_blank">Wikimedia Commons</a></div>`;
}
function renderEras(lang) {
  const host = document.querySelector('[data-eras]');
  if (!host) return;
  const mode = document.body.dataset.mode || 'kid';
  host.innerHTML = eras.map(e => {
    const body = mode === 'kid'
      ? `<p>${e.kid}</p>`
      : e.research.map(p => `<p>${p}</p>`).join('');
    const chips = (e.chips[lang] || e.chips.ar).map(c => `<span class="tag">${c}</span>`).join('');
    const review = e.review ? `<span class="tag tag--review">${lang === 'ar' ? 'يحتاج مراجعة' : 'Needs review'}</span>` : '';
    const reviewNote = e.review && e.reviewNote ? `<p class="small" style="margin-top:.8rem">${e.reviewNote}</p>` : '';
    const cta = e.id === 'ancient'
      ? `<a class="btn btn--primary era__cta" href="binaa-al-haram/">${lang === 'ar' ? 'شوف السينماتيك: بناء الهرم' : 'Watch the cinematic: building the pyramid'}</a>`
      : '';
    return `<article class="era" id="era-${e.id}">
      <div class="era__media">
        <img src="${BASE}assets/img/${e.img}-800.webp" srcset="${BASE}assets/img/${e.img}-400.webp 400w, ${BASE}assets/img/${e.img}-800.webp 800w, ${BASE}assets/img/${e.img}-1600.webp 1600w"
             sizes="(max-width: 820px) 92vw, 46vw" alt="${e.name[lang] || e.name.ar}" loading="lazy" width="800" height="560">
        ${creditLine(e, lang)}
      </div>
      <div class="era__body">
        <div class="era__num">${e.num}</div>
        <div class="era__dates">${e.dates[lang] || e.dates.ar}</div>
        <h2>${e.name[lang] || e.name.ar}</h2>
        ${body}
        <div class="era__chips">${chips}${review}</div>
        ${reviewNote}
        ${cta}
      </div>
    </article>`;
  }).join('');
  const rail = document.querySelector('[data-era-rail]');
  if (rail) {
    rail.innerHTML = eras.map((e, i) => `<button data-era-jump="era-${e.id}" ${i === 0 ? 'aria-current="true"' : ''}>${e.name[lang] || e.name.ar}</button>`).join('');
    rail.addEventListener('click', ev => {
      const b = ev.target.closest('[data-era-jump]');
      if (!b) return;
      document.getElementById(b.dataset.eraJump)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    const spy = new IntersectionObserver(es => {
      es.forEach(en => {
        if (!en.isIntersecting) return;
        rail.querySelectorAll('button').forEach(b => b.setAttribute('aria-current', String(b.dataset.eraJump === en.target.id)));
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    eras.forEach(e => { const el = document.getElementById('era-' + e.id); if (el) spy.observe(el); });
  }
}
function renderSources(lang) {
  document.querySelectorAll('[data-sources]').forEach(host => {
    host.innerHTML = sources.map(s => `<li><a href="${s.u}" rel="noopener" target="_blank">${s.t[lang] || s.t.ar}</a></li>`).join('');
  });
}
const paint = lang => { renderEras(lang); renderSources(lang); };
paint(startLang);
document.addEventListener('mh:lang', e => paint(e.detail));
document.addEventListener('mh:mode', () => renderEras(root.dataset.lang || 'ar'));

/* ---------- year ---------- */
document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
