import { scenes, sources } from './data.js';

const root = document.documentElement;
const L = () => root.dataset.lang || 'ar';
const M = () => document.body.dataset.mode === 'researcher' ? 'researcher' : 'kids';
const t = (o) => (o && (o[L()] || o.ar)) || '';
const narr = (s) => (L() === 'en' ? (s.sub && s.sub.en && s.sub.en[M()]) : s.narration[M()]) || '';

const els = {
  stage: document.querySelector('[data-cine-stage]'),
  subs: document.querySelector('[data-subs]'),
  progress: document.querySelector('[data-progress]'),
  play: document.querySelector('[data-play]'),
  mute: document.querySelector('[data-mute]'),
  subsBtn: document.querySelector('[data-subs-btn]'),
  skip: document.querySelector('[data-skip]'),
  panel: document.querySelector('[data-panel]'),
  panelBody: document.querySelector('[data-panel-body]'),
  end: document.querySelector('[data-end]'),
  counter: document.querySelector('[data-counter]')
};

const state = { i: 0, playing: false, muted: false, subsOn: true, chosen: {}, audio: null, timer: null, fallback: null };

function buildProgress() {
  els.progress.innerHTML = scenes.map((s, i) =>
    `<button data-go="${i}" aria-label="${L() === 'en' ? 'Scene' : 'مشهد'} ${i + 1}"><i></i></button>`).join('');
}
function creditEl(s) {
  return `<span class="badge badge--year">${t(s.year)}</span>` +
    (s.recon ? `<span class="badge badge--recon">${L() === 'en' ? 'Re-creation' : 'إعادة تصوّر'}</span>` : '');
}

function buildStage() {
  els.stage.innerHTML = scenes.map((s, i) => `
    <div class="cine-scene ${i === 0 ? 'is-active' : ''}" data-scene="${i}">
      <img class="cine-scene__img" src="../../assets/img/${s.img}-1600.webp" alt="" loading="${i < 2 ? 'eager' : 'lazy'}">
      <div class="cine-scene__tint"></div>
      <div class="cine-grain"></div>
      <div class="cine-badge" data-badges="${i}">${creditEl(s)}</div>
      ${s.hotspots.map((h, hi) => `
        <button class="cine-hotspot" style="left:${h.x}%;top:${h.y}%" data-hot="${i}-${hi}"
          aria-label="${t(h.t)}">${hi + 1}</button>`).join('')}
    </div>`).join('');
}

function setSubs(text) { els.subs.innerHTML = text ? `<p>${text}</p>` : ''; }

function splitSubs(text) {
  const parts = text.match(/[^.!؟…]+[.!؟…]+/g);
  if (!parts || parts.length < 2) return [text];
  const clean = parts.map(p => p.trim()).filter(Boolean);
  // merge tiny fragments so each line reads like a phrase
  const out = [];
  for (const p of clean) {
    if (out.length && out[out.length - 1].length < 24) out[out.length - 1] += ' ' + p;
    else out.push(p);
  }
  return out;
}

function clearTimers() {
  if (state.timer) { clearTimeout(state.timer); state.timer = null; }
  if (state.audio) { state.audio.pause(); state.audio.src = ''; state.audio = null; }
  if (state.fallback) { try { speechSynthesis.cancel(); } catch {} state.fallback = null; }
}

function markProgress() {
  [...els.progress.children].forEach((b, i) => {
    b.classList.toggle('done', i < state.i);
    b.classList.toggle('current', i === state.i);
  });
  els.counter.textContent = `${state.i + 1} / ${scenes.length}`;
}

function advance() {
  if (state.i >= scenes.length - 1) return endCard();
  state.i++; showScene();
}

function showScene() {
  clearTimers();
  const s = scenes[state.i];
  document.querySelectorAll('.cine-scene').forEach((el, i) => el.classList.toggle('is-active', i === state.i));
  markProgress();
  const narration = narr(s);
  const lines = splitSubs(narration);
  let li = 0;
  setSubs(state.subsOn ? lines[0] : '');
  const src = `../../assets/audio/scene${s.id}-${M()}.mp3`;
  if (state.subsOn) setSubs(lines[0]);

  const proceedAfter = (ms) => {
    state.timer = setTimeout(() => {
      if (s.choice) openChoice(s); else advance();
    }, ms);
  };

  const audio = new Audio(src);
  state.audio = audio;
  audio.muted = state.muted;
  audio.preload = 'auto';
  let started = false;
  const startLineTicker = () => {
    const dur = audio.duration && isFinite(audio.duration) ? audio.duration : lines.length * 4;
    const weights = lines.map(l => l.length);
    const total = weights.reduce((a, b) => a + b, 0);
    let acc = 0;
    const bounds = weights.map(w => { acc += w; return (acc / total) * dur; });
    audio.addEventListener('timeupdate', () => {
      const ct = audio.currentTime;
      const idx = Math.min(lines.length - 1, bounds.findIndex(b => ct <= b) === -1 ? lines.length - 1 : bounds.findIndex(b => ct <= b));
      if (idx !== li) { li = idx; if (state.subsOn) setSubs(lines[idx]); }
    });
  };

  audio.addEventListener('loadedmetadata', startLineTicker, { once: true });
  audio.addEventListener('ended', () => {
    if (s.choice) openChoice(s); else advance();
  });
  audio.addEventListener('error', () => {
    // احتياطي فقط: صوت الجهاز
    if (!state.subsOn) setSubs('');
    speak(narration, lines, () => { if (s.choice) openChoice(s); else advance(); });
  });

  const p = audio.play();
  if (p && p.catch) {
    p.then(() => { started = true; state.playing = true; syncPlayBtn(); })
      .catch(() => {
        state.playing = false; syncPlayBtn();
        // autoplay blocked: show first line, wait for user tap on play
        setSubs(state.subsOn ? lines[0] : '');
      });
  }
}

function speak(text, lines, done) {
  if (!('speechSynthesis' in window)) { state.timer = setTimeout(done, Math.max(9000, lines.length * 4200)); return; }
  const u = new SpeechSynthesisUtterance(text);
  u.lang = L() === 'en' ? 'en' : 'ar-EG';
  u.rate = 0.98;
  const v = speechSynthesis.getVoices().find(x => /ar/i.test(x.lang));
  if (v) u.voice = v;
  u.onend = done;
  state.fallback = u;
  speechSynthesis.speak(u);
  // خطوط الترجمة في وضع الاحتياطي
  let i = 0;
  const step = () => {
    if (!state.fallback) return;
    if (state.subsOn) setSubs(lines[i] || '');
    i++;
    if (i < lines.length) state.timer = setTimeout(step, 4200);
  };
  step();
}

function syncPlayBtn() {
  if (!els.play) return;
  els.play.setAttribute('aria-pressed', String(state.playing));
  els.play.innerHTML = state.playing
    ? `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14"/><rect x="14" y="5" width="4" height="14"/></svg><span>${L() === 'en' ? 'Pause' : 'إيقاف'}</span>`
    : `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg><span>${L() === 'en' ? 'Play' : 'تشغيل'}</span>`;
}

function openPanel(html) {
  els.panelBody.innerHTML = html;
  els.panel.classList.add('is-open');
  els.panel.querySelector('[data-close]')?.addEventListener('click', closePanel);
  if (state.audio) state.audio.pause();
}
function closePanel() {
  els.panel.classList.remove('is-open');
  if (state.audio && state.playing) state.audio.play().catch(() => {});
}

function openChoice(s) {
  const statusChip = (st) => {
    const map = {
      confirmed: ['chip--ok', L() === 'en' ? 'Confirmed' : 'مؤكد'],
      disputed: ['chip--disputed', L() === 'en' ? 'Disputed' : 'مختلف عليه'],
      recon: ['chip--recon', L() === 'en' ? 'Re-creation' : 'إعادة تصوّر'],
      review: ['chip--review', L() === 'en' ? 'Needs review' : 'يحتاج مراجعة']
    }[st] || ['chip--ok', st];
    return `<span class="chip ${map[0]}">${map[1]}</span>`;
  };
  openPanel(`
    <h3>${t(s.choice.q)}</h3>
    <div class="cine-choice">
      ${s.choice.options.map((o, oi) => `<button data-opt="${oi}">${t(o.label)}</button>`).join('')}
    </div>
    <div data-outcome></div>
    <div class="cine-legend">${statusChip('confirmed')}${statusChip('disputed')}${statusChip('recon')}</div>
    <div style="margin-top:1.2rem"><button class="cine-btn" data-close>${L() === 'en' ? 'Back to the scene' : 'ارجع للمشهد'}</button></div>
  `);
  els.panelBody.querySelectorAll('[data-opt]').forEach(b => {
    b.addEventListener('click', () => {
      const o = s.choice.options[+b.dataset.opt];
      state.chosen[s.id] = b.dataset.opt;
      els.panelBody.querySelector('[data-outcome]').innerHTML = `
        <div style="margin-top:1.2rem;border-top:1px solid rgba(247,240,226,.2);padding-top:1rem">
          <h3 style="font-size:1.1rem">${t(o.label)} ${statusChip(o.status)}</h3>
          <p>${t(o.outcome)}</p>
          <button class="cine-btn" data-next>${L() === 'en' ? 'Continue' : 'كمّل'}</button>
        </div>`;
      els.panelBody.querySelector('[data-next]').addEventListener('click', () => {
        closePanel(); advance();
      });
    });
  });
}

function openHotspot(s, h) {
  const chip = (st) => ({
    confirmed: `<span class="chip chip--ok">${L() === 'en' ? 'Confirmed' : 'مؤكد'}</span>`,
    disputed: `<span class="chip chip--disputed">${L() === 'en' ? 'Disputed' : 'مختلف عليه'}</span>`,
    recon: `<span class="chip chip--recon">${L() === 'en' ? 'Re-creation' : 'إعادة تصوّر'}</span>`,
    review: `<span class="chip chip--review">${L() === 'en' ? 'Needs review' : 'يحتاج مراجعة'}</span>`
  }[st] || '');
  openPanel(`
    <h3>${t(h.t)} ${chip(h.status)}</h3>
    <p>${t(h.body)}</p>
    <button class="cine-btn" data-close>${L() === 'en' ? 'Close' : 'إغلاق'}</button>
  `);
}

function openFacts() {
  const s = scenes[state.i];
  const list = (arr) => `<ul style="padding-inline-start:1.1rem;color:rgba(243,234,216,.85)">${(arr[L()] || arr.ar).map(x => `<li>${x}</li>`).join('')}</ul>`;
  openPanel(`
    <h3>${L() === 'en' ? 'What we know, and what we argue about' : 'المؤكد، والمختلف عليه'}</h3>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:1.4rem;margin-top:.6rem">
      <div><span class="chip chip--ok">${L() === 'en' ? 'Confirmed' : 'مؤكد'}</span>${list(s.facts.confirmed)}</div>
      <div><span class="chip chip--disputed">${L() === 'en' ? 'Disputed' : 'مختلف عليه'}</span>${list(s.facts.disputed)}</div>
    </div>
    <p class="small" style="color:rgba(243,234,216,.6);margin-top:1rem">${L() === 'en' ? 'Sources:' : 'المصادر:'} ${s.sources.join(' · ')}</p>
    <button class="cine-btn" data-close>${L() === 'en' ? 'Close' : 'إغلاق'}</button>
  `);
}

function endCard() {
  clearTimers();
  els.end.classList.add('is-open');
  els.end.innerHTML = `
    <div class="cine-end__card">
      <div class="eyebrow" style="justify-content:center;color:var(--gold-2)">${L() === 'en' ? 'End of the prototype' : 'نهاية النموذج'}</div>
      <h2>${L() === 'en' ? 'You just built a pyramid, roughly.' : 'إنت لسه باني هرم، تقريبًا.'}</h2>
      <p>${L() === 'en'
        ? 'What you saw is a re-creation of an argument, not a recording. The confirmed facts are labelled, the disputed ones stay disputed, and nothing here is invented to fill a gap.'
        : 'اللي شفته إعادة تصوّر لجدل علمي، مش تسجيل. المؤكد معلّم، والمختلف عليه فضل مختلف عليه، ومفيش حاجة اتلفّقت عشان تتمّ الحكاية.'}</p>
      <div class="cine-end__acts">
        <a class="btn btn--primary" href="../../asr/">${L() === 'en' ? 'Back to the eras' : 'ارجع للعصور'}</a>
        <button class="cine-btn" data-replay>${L() === 'en' ? 'Watch again' : 'شوف تاني'}</button>
        <button class="cine-btn" data-switch-mode>${L() === 'en' ? 'Switch to the other mode' : 'جرّب الوضع التاني'}</button>
      </div>
      <p class="small" style="margin-top:1.4rem;color:rgba(243,234,216,.6)">${L() === 'en' ? 'Sources: ' : 'المصادر: '}${sources.map(s => s.t[L()] || s.t.ar).join(' · ')}</p>
    </div>`;
  els.end.querySelector('[data-replay]').addEventListener('click', () => {
    els.end.classList.remove('is-open'); state.i = 0; showScene();
  });
  els.end.querySelector('[data-switch-mode]').addEventListener('click', () => {
    const next = document.body.dataset.mode === 'researcher' ? 'kid' : 'researcher';
    document.querySelector(`[data-mode-btn="${next}"]`)?.click();
    els.end.classList.remove('is-open'); state.i = 0; showScene();
  });
}

/* ---- wiring ---- */
buildStage();
buildProgress();
showScene();
syncPlayBtn();

els.play?.addEventListener('click', () => {
  if (!state.audio) return showScene();
  if (state.playing) { state.audio.pause(); state.playing = false; }
  else { state.audio.play().catch(() => {}); state.playing = true; }
  syncPlayBtn();
});
els.mute?.addEventListener('click', () => {
  state.muted = !state.muted;
  if (state.audio) state.audio.muted = state.muted;
  els.mute.setAttribute('aria-pressed', String(state.muted));
  els.mute.querySelector('span').textContent = state.muted
    ? (L() === 'en' ? 'Unmute' : 'شغّل الصوت')
    : (L() === 'en' ? 'Mute' : 'اكتم');
});
els.subsBtn?.addEventListener('click', () => {
  state.subsOn = !state.subsOn;
  els.subsBtn.setAttribute('aria-pressed', String(state.subsOn));
  if (!state.subsOn) setSubs('');
  else setSubs(splitSubs(narr(scenes[state.i]))[0]);
});
els.skip?.addEventListener('click', () => { closePanel(); advance(); });
els.progress?.addEventListener('click', e => {
  const b = e.target.closest('[data-go]');
  if (!b) return;
  closePanel(); state.i = +b.dataset.go; showScene();
});
document.querySelector('[data-facts]')?.addEventListener('click', openFacts);
document.addEventListener('click', e => {
  const h = e.target.closest('[data-hot]');
  if (!h) return;
  const [si, hi] = h.dataset.hot.split('-').map(Number);
  openHotspot(scenes[si], scenes[si].hotspots[hi]);
});
addEventListener('keydown', e => {
  if (e.key === 'Escape') closePanel();
  if (e.key === ' ' && e.target === document.body) { e.preventDefault(); els.play?.click(); }
  if (e.key === 'ArrowRight' && L() === 'rtl') { closePanel(); advance(); }
  if (e.key === 'ArrowLeft' && L() === 'ltr') { closePanel(); advance(); }
});
document.addEventListener('mh:mode', () => { const i = state.i; state.i = i; showScene(); });
document.addEventListener('mh:lang', () => { buildProgress(); markProgress(); showScene(); });
