import { sites, govs, types, visitNote } from './sites.js';
import { eras } from './data.js';
const root = document.documentElement;
const L = () => root.dataset.lang || 'ar';
const BASE = new URL('../../', import.meta.url).href;
const el = (id) => document.querySelector(id);
const govName = (id) => { const g = govs.find(g => g.id === id); return g ? (g[L()] || g.ar) : id; };
const typeName = (id) => { const t = types.find(t => t.id === id); return t ? (t[L()] || t.ar) : id; };
const eraName = (id) => { const e = eras.find(e => e.id === id); return e ? (e.name[L()] || e.name.ar) : id; };
const state = { q: '', gov: '', era: '', type: '' };

function fillSelect(sel, items, label) {
  sel.innerHTML = `<option value="">${label}</option>` + items.map(i => `<option value="${i.id}">${i[L()] || i.ar}</option>`).join('');
}
function render() {
  fillSelect(el('#f-gov'), govs, L() === 'en' ? 'All governorates' : 'كل المحافظات');
  fillSelect(el('#f-era'), eras, L() === 'en' ? 'All eras' : 'كل العصور');
  fillSelect(el('#f-type'), types, L() === 'en' ? 'All types' : 'كل الأنواع');
  el('#f-gov').value = state.gov; el('#f-era').value = state.era; el('#f-type').value = state.type;
  el('#q').value = state.q;
  el('#q').placeholder = L() === 'en' ? 'Search a site' : 'ابحث عن موقع';
  const q = state.q.trim();
  const list = sites.filter(s =>
    (!state.gov || s.gov === state.gov) && (!state.era || s.era === state.era) && (!state.type || s.type === state.type) &&
    (!q || (s.name.ar + ' ' + s.name.en + ' ' + govName(s.gov) + ' ' + (s.area[L()] || s.area.ar)).includes(q)));
  el('#count').textContent = L() === 'en' ? `${list.length} of ${sites.length} sites` : `${list.length} من ${sites.length} موقع`;
  el('#grid').innerHTML = list.map(s => {
    const tag = s.ready
      ? `<span class="status status--ready">${L() === 'en' ? '3D scene ready' : 'مشهد 3D جاهز'}</span>`
      : `<span class="status status--soon">${L() === 'en' ? 'In progress' : 'قيد التنفيذ'}</span>`;
    const media = s.img
      ? `<div class="card__media"><img src="${BASE}assets/img/${s.img}-800.webp" alt="${s.name[L()] || s.name.ar}" loading="lazy"></div>`
      : `<div class="card__media card__media--plain"><b>${typeName(s.type)}</b><small>${L()==='en'?'Photo: needs review':'صورة الموقع: يحتاج مراجعة'}</small></div>`;
    const body = `<div class="card__body"><h3>${s.name[L()] || s.name.ar}</h3>
        <p class="site-meta">${govName(s.gov)} · ${s.area[L()] || s.area.ar} · ${eraName(s.era)}</p>
        <p>${s.why[L()] || s.why.ar}</p><div class="card__foot">${tag}</div></div>`;
    return s.ready ? `<a class="card" href="${s.id}/">${media}${body}</a>` : `<div class="card card--static">${media}${body}</div>`;
  }).join('');
}
['#q', '#f-gov', '#f-era', '#f-type'].forEach(sel => {
  el(sel).addEventListener('input', () => {
    state.q = el('#q').value; state.gov = el('#f-gov').value; state.era = el('#f-era').value; state.type = el('#f-type').value;
    render();
  });
});
document.addEventListener('mh:lang', render);
render();
const note = () => { el('#visit-note').textContent = visitNote[L()] || visitNote.ar; };
note(); document.addEventListener('mh:lang', note);
