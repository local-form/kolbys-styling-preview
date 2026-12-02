/* Kolby's Styling Salon · "Find your chair". Prices and times from the shop's own SQUIRE booking page (read 2026-11-30). */
const SQUIRE = 'https://getsquire.com/discover/barbershop/kolbys-styling-salon-bloomfield';

const PEOPLE = [
  { id: 'q',      name: 'Q',      role: 'Owner · cuts' },
  { id: 'mike',   name: 'Mike',   role: 'Cuts' },
  { id: 'tye',    name: 'Tye',    role: 'Cuts · brows' },
  { id: 'payton', name: 'Payton', role: 'Locs · natural · sew-ins · colour' },
  { id: 'suzana', name: 'Suzana', role: 'Colour · lashes · make-up' }
];

const SERVICES = [
  { id: 'cut', label: 'Cut & fade', who: ['q', 'mike', 'tye'], time: 'About 45 min', img: 'w-fade', alt: 'Fresh taper fade with a sharp line-up, from Kolby’s Instagram',
    rows: [['Adult haircut, razor included', '$35–45'], ['Haircut + beard, hot towel', '$45–50'], ['Clipper cut', '$45'], ['Senior cut', '$25']] },
  { id: 'beard', label: 'Shape-up & beard', who: ['q', 'mike', 'tye'], time: 'About 30 min', img: 'w-fade', alt: '',
    rows: [['Shape-up, hot towel', '$20–25'], ['Shape-up + beard', '$25–35'], ['Add-ons: brows, designs, shampoo', '$10–25']] },
  { id: 'locs', label: 'Locs', who: ['payton'], time: 'About 2 h',
    rows: [['Loc maintenance', 'from $125'], ['Loc repair consultation', '15 min']] },
  { id: 'natural', label: 'Silk press & natural', who: ['payton'], time: 'About 2 h',
    rows: [['Silk press', '$115'], ['Blowout', '$50'], ['Wash and go', '$65'], ['Curly cut', '$125']] },
  { id: 'braids', label: 'Braids, sew-ins & wigs', who: ['payton'], time: '2–6 h',
    rows: [['Medium knotless braids, hair included', '$230'], ['Traditional sew-in', '$200'], ['Quick weave', '$160'], ['Wig install', '$150']] },
  { id: 'colour', label: 'Colour', who: ['payton', 'suzana'], time: '1–4 h', img: 'w-colour', alt: 'Long layered hair with bright pink panels, from Kolby’s Instagram',
    rows: [['Single process colour', '$95'], ['Root touch-up', '$75'], ['Highlights', 'from $250'], ['Total blonde (consult first)', '$200']] },
  { id: 'lashes', label: 'Lashes, brows & make-up', who: ['suzana'], time: '30 min–1 h 45',
    rows: [['Lash extensions', 'from $50'], ['Brow wax or thread', '$10'], ['Soft glam make-up', '$100'], ['Full glam make-up', '$130']] },
  { id: 'kids', label: 'Kids', who: ['q', 'mike', 'tye'], time: 'About 30 min',
    rows: [['Kids cut, 12 and under', '$25'], ['Kids shape-up', '$10'], ['Teen cut, 13–19', '$25–35']] }
];

const $ = (s, r = document) => r.querySelector(s);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* The room: five chairs under ring lights, going back to the right, plus two dark rings further back. */
const DEPTH = [1, .9, .81, .73, .66, .6, .55];
const X = [10.5, 29.5, 48, 66, 84.5, 95, 104];
function buildRoom() {
  const wrap = $('#chairs');
  wrap.innerHTML = DEPTH.map((s, i) => {
    const p = PEOPLE[i];
    const style = `--s:${s};--x:${X[i]}%;--i:${i}`;
    if (!p) return `<div class="chair ghost" style="${style}" aria-hidden="true"><span class="ring"></span></div>`;
    return `<button class="chair" type="button" data-p="${p.id}" style="${style}" aria-label="${p.name}: ${p.role}">
      <span class="ring"></span><span class="cone"></span>
      <svg class="seat" viewBox="0 0 100 150" aria-hidden="true">
        <ellipse class="s-shadow" cx="50" cy="140" rx="44" ry="7"/>
        <path class="s-arm" d="M3 66c0-4 3-6 7-6h8v34H8c-3 0-5-2-5-5zM97 66c0-4-3-6-7-6h-8v34h10c3 0 5-2 5-5z"/>
        <path class="s-chrome" d="M4 62h14v3H4zM82 62h14v3H82z"/>
        <path class="s-leather" d="M37 3h26a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6H37a6 6 0 0 1-6-6V9a6 6 0 0 1 6-6z"/>
        <rect class="s-chrome" x="46" y="22" width="8" height="6"/>
        <path class="s-leather" d="M26 27h48c8 0 13 5 13 13v44c0 6-4 10-10 10H23c-6 0-10-4-10-10V40c0-8 5-13 13-13z"/>
        <path class="s-tuft" d="M30 40v44M50 40v44M70 40v44"/>
        <rect class="s-chrome" x="44" y="94" width="12" height="36" rx="2"/>
        <ellipse class="s-disc" cx="50" cy="135" rx="36" ry="6.5"/>
        <path class="s-rim" d="M14 44c0-10 5-17 14-17h44c9 0 14 7 14 17M32 12c0-6 3-9 7-9h22c4 0 7 3 7 9"/>
      </svg>
      <span class="pool"></span>
      <span class="plate">${p.name}</span>
    </button>`;
  }).join('');
}

function buildChips() {
  $('#chips').innerHTML = SERVICES.map(s => `<button type="button" class="chip" data-s="${s.id}" aria-pressed="false">${s.label}</button>`).join('');
}

const names = ids => { const n = ids.map(id => PEOPLE.find(p => p.id === id).name); return n.length < 3 ? n.join(' or ') : n.slice(0, -1).join(', ') + ' or ' + n.at(-1); };

function show(id) {
  const s = SERVICES.find(x => x.id === id) || SERVICES[0];
  const room = $('#room');
  room.dataset.on = s.id;
  document.querySelectorAll('.chair[data-p]').forEach(c => {
    const on = s.who.includes(c.dataset.p);
    if (on && !c.classList.contains('lit') && !reduce) { c.classList.remove('flick'); void c.offsetWidth; c.classList.add('flick'); }
    c.classList.toggle('lit', on);
  });
  document.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', c.dataset.s === s.id));
  $('#card').innerHTML = `
    ${s.img ? `<img class="card-img" src="assets/img/${s.img}.webp" width="640" height="800" alt="${s.alt}">` : ''}
    <div class="card-main">
      <p class="card-k">${s.time}</p>
      <h2 class="card-h">${s.label}</h2>
      <p class="card-who">Ask for <b>${names(s.who)}</b></p>
    </div>
      <ul class="card-rows">${s.rows.map(r => `<li><span>${r[0]}</span><b>${r[1]}</b></li>`).join('')}</ul>
      <div class="card-acts">
        <a class="btn btn-primary" href="#request" data-req="${s.id}">Request this chair</a>
        <a class="btn btn-ghost" href="${SQUIRE}" target="_blank" rel="noopener">Book on SQUIRE</a>
      </div>
      <p class="card-note">Prices from Kolby's own booking page. The shop confirms.</p>`;
}

buildRoom();
buildChips();
show(new URLSearchParams(location.search).get('s') || 'cut');
$('#chips').addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) show(b.dataset.s); });
$('#chairs').addEventListener('click', e => {
  const c = e.target.closest('.chair[data-p]'); if (!c) return;
  const first = SERVICES.find(s => s.who[0] === c.dataset.p) || SERVICES.find(s => s.who.includes(c.dataset.p));
  show(first.id);
});

/* ---------- Menu (all from SQUIRE) ---------- */
const MENU = [
  { h: 'Cuts & shape-ups', s: 'cut', items: [['Adult haircut, razor included', '$35–45'], ['Haircut + beard, hot towel', '$45–50'], ['Shape-up', '$20–25'], ['Shape-up + beard', '$25–35'], ['Clipper cut', '$45'], ['Senior cut', '$25'], ['Signature cut with cleanse and blow-dry', '$75'], ['Women’s cut with style', '$60']] },
  { h: 'Kids & teens', s: 'kids', items: [['Kids cut, 12 and under', '$25'], ['Kids shape-up', '$10'], ['Teen cut, 13–19', '$25–35'], ['Teen shape-up', '$15–20']] },
  { h: 'Natural hair & styling', s: 'natural', items: [['Silk press', '$115'], ['Blowout', '$50'], ['Wash and go', '$65'], ['Curly cut', '$125'], ['Rod set, bantu knots or twist-out', '$85']] },
  { h: 'Locs', s: 'locs', items: [['Loc maintenance', 'from $125'], ['Loc repair consultation', '15 min']] },
  { h: 'Braids, sew-ins & wigs', s: 'braids', items: [['Medium knotless braids, hair included', '$230'], ['Traditional sew-in', '$200'], ['Quick weave', '$160'], ['Wig install', '$150']] },
  { h: 'Colour', s: 'colour', items: [['Single process colour', '$95'], ['Root touch-up', '$75'], ['Gloss', '$60'], ['Root blend', '$60'], ['Partial highlights', '$250'], ['Full highlights', '$350'], ['Total blonde', '$200'], ['Balayage', 'from $300'], ['Men’s platinum', '$170']] },
  { h: 'Treatments', items: [['Olaplex repair and protect', '$40'], ['Colour locking treatment', '$25'], ['Smoothing treatment', '$200'], ['Keratin treatment', '$300'], ['Vegan keratin', 'from $200']] },
  { h: 'Lashes, brows & face', s: 'lashes', items: [['Lash extensions', 'from $50'], ['Brow design', '$30'], ['Brow wax or thread', '$10'], ['Express facial', '$50'], ['Deep facial', '$100'], ['Men’s facial', '$60'], ['Soft glam make-up', '$100'], ['Full glam make-up', '$130']] }
];
const wide = matchMedia('(min-width:700px)').matches;
$('#menu-grid').innerHTML = MENU.map((g, i) => `<details class="mcard" data-reveal${wide || i === 0 ? ' open' : ''}>
  <summary><h3>${g.h}</h3><span class="mcount">${g.items.length} services</span></summary>
  <ul>${g.items.map(i => `<li><span>${i[0]}</span><b>${i[1]}</b></li>`).join('')}</ul>
  ${g.s ? `<button type="button" class="mlink" data-light="${g.s}">Who does this? <span aria-hidden="true">↑</span></button>` : '<p class="mnote">Ask the shop who does it.</p>'}
</details>`).join('');

/* ---------- People ---------- */
const BIO = {
  q: ['The owner. Cuts and shape-ups, and the host who knows everyone by name.', '“Mike and Q are like fam.” Gibral'],
  mike: ['Cuts and fades for regulars who have kept coming back for years.', '“Neighborhood vibes at this shop.” Gibral'],
  tye: ['Cuts, line-ups and brows. Talks you through the cut.', '“Will definitely rebook with him.” Tora'],
  payton: ['Locs from install to upkeep, natural hair, sew-ins and colour.', '“Consistent, knowledgeable, professional.” Dion'],
  suzana: ['Colour, lashes, brows and make-up. Se habla español.', '']
};
$('#people').innerHTML = PEOPLE.map(p => `<article class="person" data-reveal>
  <span class="p-ring" aria-hidden="true">${p.name[0]}</span>
  <h3>${p.name}</h3><p class="p-role">${p.role}</p>
  <p>${BIO[p.id][0]}</p>${BIO[p.id][1] ? `<p class="p-quote">${BIO[p.id][1]}</p>` : ''}
  <div class="p-acts"><button type="button" class="btn btn-ghost btn-sm" data-chair="${p.id}">Light my chair</button><a class="btn btn-ghost btn-sm" href="#request" data-with="${p.id}">Request ${p.name}</a></div>
</article>`).join('');

const goHero = () => document.querySelector('.room').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
document.addEventListener('click', e => {
  const l = e.target.closest('[data-light]'); if (l) { show(l.dataset.light); goHero(); return; }
  const c = e.target.closest('[data-chair]'); if (c) { const s = SERVICES.find(x => x.who[0] === c.dataset.chair) || SERVICES.find(x => x.who.includes(c.dataset.chair)); show(s.id); goHero(); return; }
  const r = e.target.closest('[data-req]'); if (r) { const s = SERVICES.find(x => x.id === r.dataset.req); const g = MENU.find(x => x.s === (s.id === 'beard' ? 'cut' : s.id)); prefill(g.items[s.id === 'beard' ? 3 : 0][0], s.who.length === 1 ? s.who[0] : ''); return; }
  const w = e.target.closest('[data-with]'); if (w) prefill('', w.dataset.with);
});

/* ---------- Hours (Google and Instagram agree) ---------- */
const HOURS = [['Sunday', null], ['Monday', null], ['Tuesday', [10, 19]], ['Wednesday', [10, 19]], ['Thursday', [10, 19]], ['Friday', [10, 19]], ['Saturday', [10, 19]]];
const pinned = new URLSearchParams(location.search).get('now');
const now = pinned ? new Date(pinned) : new Date(new Date().toLocaleString('en-US', { timeZone: 'America/New_York' }));
$('#hours').innerHTML = [2, 3, 4, 5, 6, 0, 1].map(d => { const [n, h] = HOURS[d]; const today = d === now.getDay();
  return `<tr${today ? ' class="today"' : ''}><th scope="row">${n}${today ? ' <em>today</em>' : ''}</th><td>${h ? '10 am – 7 pm' : 'Closed'}</td></tr>`; }).join('');

/* ---------- Request form (front end only) ---------- */
const form = $('#form'), fs = $('#f-service'), fw = $('#f-who'), fd = $('#f-day');
fs.innerHTML = '<option value="">Pick a service</option>' + MENU.map(g => `<optgroup label="${g.h}">${g.items.map(i => `<option>${i[0]}</option>`).join('')}</optgroup>`).join('') + '<option>Not sure yet</option>';
fw.innerHTML += PEOPLE.map(p => `<option value="${p.id}">${p.name}</option>`).join('');
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
fd.min = iso(now);
function prefill(service, who) {
  if (service) fs.value = service;
  if (who !== undefined) fw.value = who;
  $('#f-done').hidden = true;
}
const dayOf = v => { const [y, m, d] = v.split('-').map(Number); return new Date(y, m - 1, d); };
fd.addEventListener('change', () => { $('#f-warn').hidden = !(fd.value && [0, 1].includes(dayOf(fd.value).getDay())); });
form.addEventListener('submit', e => {
  e.preventDefault();
  const name = form.name.value.trim(), phone = form.phone.value.replace(/\D/g, '');
  if (!name || phone.length < 10) { $('#f-err').hidden = false; (name ? form.phone : form.name).focus(); return; }
  $('#f-err').hidden = true;
  const svc = fs.value && fs.value !== 'Not sure yet' ? fs.value : 'An appointment';
  const who = fw.value ? ' with ' + PEOPLE.find(p => p.id === fw.value).name : '';
  const day = fd.value ? ', ' + dayOf(fd.value).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }) : '';
  const t = form.time.value ? ', ' + form.time.value : '';
  $('#f-summary').textContent = `${svc}${who}${day}${t}, for ${name}.`;
  const done = $('#f-done'); done.hidden = false; done.focus();
});
form.addEventListener('input', () => { if (!$('#f-err').hidden && form.name.value.trim() && form.phone.value.replace(/\D/g, '').length >= 10) $('#f-err').hidden = true; });

/* ---------- Reveal on scroll ---------- */
(() => {
  const els = [...document.querySelectorAll('[data-reveal]')];
  if (reduce || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('is-visible')); return; }
  const n = new Map();
  els.forEach(e => { const p = e.parentElement, i = n.get(p) || 0; e.style.setProperty('--d', Math.min(i, 6) * .08 + 's'); n.set(p, i + 1); });
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); } }), { threshold: .01, rootMargin: '0px 0px -8% 0px' });
  els.forEach(e => io.observe(e));
  setTimeout(() => els.forEach(e => { if (e.getBoundingClientRect().top < innerHeight) e.classList.add('is-visible'); }), 1500);
})();
