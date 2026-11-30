import { PROJECTS, SKILLS, SIM, SIM_COLORS, SIM_STYLES, SIM_FONTS, wa, DEFAULT_MSG } from './data.js?v=20261130j';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = (n) => String(n).padStart(2, '0');
const ico = (n, c = '') => `<svg class="ico ${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const sleep = (ms) => new Promise((r) => setTimeout(r, reduce ? 0 : ms));

/* ---------- WhatsApp: todo link com data-wa ganha número e mensagem pronta ---------- */
function wireWhatsApp(root = document) {
  $$('[data-wa]', root).forEach((a) => { a.href = wa(a.dataset.wa || DEFAULT_MSG); });
}
wireWhatsApp();

/* ---------- cores que mudam suavemente com a rolagem ---------- */
const themeIO = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) document.body.dataset.theme = e.target.dataset.theme;
}), { rootMargin: '-48% 0px -48% 0px' });
$$('main [data-theme]').forEach((s) => themeIO.observe(s));

/* ---------- menu ---------- */
const nav = $('#nav'), navLinks = $$('.nav-links a'), waFloat = $('.wa-float');
// botão flutuante some na área de contato (lá já tem WhatsApp) para não cobrir nada
let inContact = false;
new IntersectionObserver((es) => { inContact = es[0].isIntersecting; waFloat.classList.toggle('away', inContact); }, { threshold: 0.05 }).observe($('#contato'));
const sections = ['projetos', 'simulador', 'sobre', 'contato'].map((id) => document.getElementById(id));
let lastY = scrollY;
function onScroll() {
  const y = scrollY;
  waFloat.classList.toggle('show', y > innerHeight * 0.6);
  nav.classList.toggle('hide', y > lastY && y > 400 && $('#mmenu').hidden);
  lastY = y;
  let cur = '';
  sections.forEach((s) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) cur = s.id; });
  navLinks.forEach((a) => a.classList.toggle('on', a.getAttribute('href') === `#${cur}`));
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const burger = $('#burger'), mmenu = $('#mmenu');
const setMenu = (open) => { burger.setAttribute('aria-expanded', open); mmenu.hidden = !open; };
burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
$$('a', mmenu).forEach((a) => a.addEventListener('click', () => setMenu(false)));

/* ---------- conversa de exemplo no início ---------- */
(() => {
  const box = $('#heroChat');
  const talks = [
    ['Oi! Perco muitos pedidos no WhatsApp, não dou conta de responder todo mundo.', 'Dá pra resolver! Monto um cardápio online: o cliente escolhe, paga e o pedido chega organizado pra você.'],
    ['Meu negócio quase não tem presença na internet.', 'Crio um site profissional com seus serviços, fotos e um botão direto pro seu WhatsApp.'],
    ['Controlo tudo em planilha e papel, vive dando erro.', 'Faço um sistema sob medida: clientes, financeiro e relatórios num lugar só.'],
  ];
  const bubble = (who, text, time) => `<div class="bb ${who}">${esc(text)}<small>${time}${who === 'me' ? ' ✓✓' : ''}</small></div>`;
  if (reduce) { box.innerHTML = bubble('them', talks[0][0], '09:41') + bubble('me', talks[0][1], '09:42'); return; }
  let k = 0;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  (async function loop() {
    for (;;) {
      const [q, a] = talks[k % talks.length]; k++;
      box.innerHTML = '';
      await wait(500);
      box.insertAdjacentHTML('beforeend', bubble('them', q, '09:41'));
      await wait(1100);
      box.insertAdjacentHTML('beforeend', '<div class="bb me typing"><i></i><i></i><i></i></div>');
      await wait(1500);
      box.lastElementChild.remove();
      box.insertAdjacentHTML('beforeend', bubble('me', a, '09:42'));
      await wait(5200);
      box.classList.add('out'); await wait(400); box.classList.remove('out');
    }
  })();
})();

/* ---------- moldura de navegador (cards e detalhes) ---------- */
const bar = (p) => `<div class="bbar"><span class="dots"><i></i><i></i><i></i></span><span class="addr">${p.logo ? `<img src="${p.logo}" alt="">` : ''}${ico('lock')}<span>${esc(p.frame)}</span></span><span class="bbtn">${ico('refresh')}</span></div>`;
const screenOf = (p) => (p.full ? { src: p.full, full: true, alt: `Página do ${p.name}` } : { src: p.images[0].src, full: false, alt: p.images[0].alt });

/* ---------- projetos: cards flutuando na mão ---------- */
const N = PROJECTS.length;
const deck = $('#deck'), stage = $('#stage');
let cur = 0, pos = 0;

deck.innerHTML = `<div class="float">${PROJECTS.map((p, i) => {
  const s = screenOf(p);
  return `<div class="fcard" data-i="${i}">${bar(p)}<div class="screen ${s.full ? 'full' : 'cover'}"><img src="${s.src}" alt="${esc(s.alt)}" draggable="false" loading="${i < 2 ? 'eager' : 'lazy'}"></div><span class="open">Entrar no site ${ico('up-right')}</span></div>`;
}).join('')}</div>`;
const cards = $$('.fcard', deck);

$('#plist').innerHTML = PROJECTS.map((p, i) => `<li><button data-go="${i}"><span class="lg">${p.logo ? `<img src="${p.logo}" alt="">` : ''}</span><span class="n">${pad(i + 1)}</span><span class="t">${esc(p.name)}</span><span class="c">${esc(p.category)}</span></button></li>`).join('');

// o nome do projeto sempre cabe inteiro
function fitTitle() {
  const box = $('#stageTitle'), span = box.firstElementChild;
  if (!span) return;
  box.style.fontSize = '';
  const max = box.clientWidth * 0.92, w = span.scrollWidth;
  if (w > max) box.style.fontSize = `${parseFloat(getComputedStyle(box).fontSize) * (max / w)}px`;
}

// o site "rola" sozinho dentro da tela do card da frente
const scrolls = new Map();
function autoScroll() {
  cards.forEach((c, i) => {
    const img = $('.screen.full img', c);
    if (!img) return;
    const old = scrolls.get(c);
    if (i !== cur || reduce) { if (old) { old.cancel(); scrolls.delete(c); } return; }
    if (old) return;
    const run = () => {
      if (i !== cur || scrolls.has(c)) return;
      const dist = img.offsetHeight - img.parentElement.clientHeight;
      if (dist <= 0) return;
      scrolls.set(c, img.animate(
        [{ transform: 'translateY(0)' }, { transform: 'translateY(0)', offset: 0.1 }, { transform: `translateY(${-dist}px)`, offset: 0.9 }, { transform: `translateY(${-dist}px)` }],
        { duration: Math.max(10000, dist * 10), iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' }));
    };
    img.complete && img.naturalHeight ? run() : img.addEventListener('load', run, { once: true });
  });
}
addEventListener('resize', () => { scrolls.forEach((a) => a.cancel()); scrolls.clear(); autoScroll(); fitTitle(); });

const wrapOff = (i, p) => { let o = (((i - p) % N) + N) % N; if (o > N / 2) o -= N; return o; };
function layout() {
  cards.forEach((c, i) => {
    const o = wrapOff(i, pos), a = Math.abs(o);
    c.style.transform = `translate3d(${o * 46}%, ${a * 18}px, ${-a * 170}px) rotateX(14deg) rotateY(${o * -28}deg) rotateZ(${o * 5 - 2.5}deg) scale(${1 - a * 0.1})`;
    // nítido: sem escurecer nem desbotar os cards vizinhos; só some o que está longe
    c.style.opacity = a > 1.6 ? 0 : a > 1.15 ? (1.6 - a) / 0.45 : 1;
    c.style.zIndex = 100 - Math.round(a * 10);
    c.style.pointerEvents = a > 1.5 ? 'none' : '';
    c.classList.toggle('front', a < 0.5);
  });
}
function setAnim(on) { cards.forEach((c) => (c.style.transition = on && !reduce ? 'transform .7s cubic-bezier(.22,.8,.24,1), opacity .5s' : 'none')); }

function updateInfo() {
  const p = PROJECTS[cur];
  $('#stageName').textContent = p.name;
  $('#stageCat').textContent = p.category;
  const logo = $('#stageLogo'); logo.style.display = p.logo ? '' : 'none'; if (p.logo) logo.src = p.logo;
  $('#stageCount').textContent = `${pad(cur + 1)} / ${pad(N)}`;
  $$('#stageDots button').forEach((b, i) => b.setAttribute('aria-current', i === cur));
  $('#stageTitle').innerHTML = `<span>${esc(p.name)}</span>`;
  fitTitle();
  $('#pbar').style.width = `${((cur + 1) / N) * 100}%`;
  $$('#plist button').forEach((b, i) => b.setAttribute('aria-current', i === cur));
  const info = $('#pinfo');
  info.innerHTML = `
    <p>${esc(p.short)}</p>
    <div class="tags">${p.stack.slice(0, 6).map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
    <div class="actions">
      <button class="btn btn-accent btn-sm" data-open="${cur}">Entrar no projeto ${ico('arrow-r')}</button>
      <a class="btn btn-ghost btn-sm" data-wa="Olá, Bernardo! Vi o projeto ${esc(p.name)} no seu site e quero algo parecido para o meu negócio." href="#" target="_blank" rel="noopener">Quero algo parecido</a>
    </div>`;
  info.style.animation = 'none'; void info.offsetWidth; info.style.animation = '';
  wireWhatsApp(info);
}
function go(i) {
  const target = ((i % N) + N) % N;
  pos += wrapOff(target, pos); // caminho mais curto: volta e avança em loop
  cur = target;
  setAnim(true); layout(); updateInfo(); autoScroll();
}
$('#carPrev').addEventListener('click', () => go(cur - 1));
$('#carNext').addEventListener('click', () => go(cur + 1));
$('#plist').addEventListener('click', (e) => { const b = e.target.closest('[data-go]'); if (b) go(+b.dataset.go); });
$('#pinfo').addEventListener('click', (e) => { const b = e.target.closest('[data-open]'); if (b) openModal(+b.dataset.open); });

// arrastar com o dedo ou o mouse
let drag = null;
stage.addEventListener('pointerdown', (e) => {
  if (e.button !== 0 && e.pointerType === 'mouse') return;
  drag = { x: e.clientX, y: e.clientY, start: pos, id: e.pointerId, axis: null };
});
stage.addEventListener('pointermove', (e) => {
  if (!drag || e.pointerId !== drag.id) return;
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  if (!drag.axis && Math.hypot(dx, dy) > 6) {
    drag.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
    if (drag.axis === 'x') { stage.setPointerCapture(e.pointerId); stage.classList.add('dragging'); setAnim(false); }
  }
  if (drag.axis !== 'x') return;
  pos = drag.start - dx / (stage.clientWidth * 0.42);
  if (!drag.raf) drag.raf = requestAnimationFrame(() => { if (drag) drag.raf = 0; layout(); });
});
stage.addEventListener('pointerup', (e) => {
  if (!drag || e.pointerId !== drag.id) return;
  const d = drag; drag = null; stage.classList.remove('dragging');
  if (d.axis === 'x') { go(Math.round(pos)); return; }
  if (d.axis === null) {
    const card = e.target.closest('.fcard');
    if (!card) return;
    const i = +card.dataset.i;
    i === cur ? openModal(i) : go(i);
  }
});
stage.addEventListener('pointercancel', (e) => { if (drag && e.pointerId === drag.id) { drag = null; stage.classList.remove('dragging'); go(Math.round(pos)); } });

// rolagem do mouse em cima da mão troca os cards
let acc = 0, lock = false;
stage.addEventListener('wheel', (e) => {
  const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
  e.preventDefault();
  if (lock) return;
  acc += d;
  if (Math.abs(acc) > 30) { go(cur + (acc > 0 ? 1 : -1)); acc = 0; lock = true; setTimeout(() => (lock = false), 550); }
}, { passive: false });
stage.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); }
  if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); }
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(cur); }
});
$('#stageDots').innerHTML = PROJECTS.map((p, i) => `<button type="button" aria-label="${esc(p.name)}" data-dot="${i}"></button>`).join('');
$('#stageDots').addEventListener('click', (e) => { const b = e.target.closest('[data-dot]'); if (b) { e.stopPropagation(); go(+b.dataset.dot); } });
$('#stageDots').addEventListener('pointerdown', (e) => e.stopPropagation());
setAnim(false); layout(); updateInfo(); autoScroll();
document.fonts?.ready.then(fitTitle);

/* ---------- detalhes do projeto: dá para rolar o site por dentro ---------- */
const modal = $('#modal'), mbody = $('#modalBody');
let open = -1, lastFocus = null;
function renderModal(i) {
  const p = PROJECTS[i]; open = i;
  const views = [...(p.full ? [{ src: p.full, alt: `Página completa do ${p.name}`, full: true }] : []), ...p.images.map((im) => ({ ...im, full: false }))];
  const view = (v) => `<div class="m-screen ${v.full ? 'full' : 'cover'}" tabindex="0"><img src="${v.src}" alt="${esc(v.alt)}"></div>`;
  mbody.innerHTML = `
    <div class="m-head"><span class="lg">${p.logo ? `<img src="${p.logo}" alt="">` : ''}</span><div><span class="m-cat">${esc(p.category)}</span><h2 id="mTitle">${esc(p.name)}</h2></div></div>
    <p class="m-lead">${esc(p.intro)}</p>
    <div class="m-shot">
      <div class="m-browser">${bar(p)}<div id="mView">${view(views[0])}</div></div>
      ${views[0].full ? `<p class="m-hint">${ico('cursor')} Role dentro da tela para navegar pelo site.</p>` : ''}
      ${views.length > 1 ? `<div class="m-thumbs">${views.map((v, k) => `<button data-v="${k}" aria-label="Ver imagem ${k + 1}" aria-current="${k === 0}"><img src="${v.src}" alt=""></button>`).join('')}</div>` : ''}
    </div>
    <div class="m-grid">
      <div class="m-box"><h4>O problema</h4><p>${esc(p.problem)}</p></div>
      <div class="m-box"><h4>A solução</h4><p>${esc(p.solution)}</p></div>
    </div>
    <div class="m-sec"><h4>Principais funcionalidades</h4><ul class="m-feats">${p.features.map((f) => `<li>${ico('check')}${esc(f)}</li>`).join('')}</ul></div>
    <div class="m-sec"><h4>Tecnologias</h4><div class="tags">${p.stack.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div></div>
    <div class="m-links">
      ${p.links.map((l) => (l.wa
        ? `<a class="btn btn-accent" data-wa="${esc(l.wa)}" href="#" target="_blank" rel="noopener">${esc(l.label)}</a>`
        : `<a class="btn btn-ghost" href="${l.href}" target="_blank" rel="noopener">${esc(l.label)} ${ico('up-right')}</a>`)).join('')}
      <a class="btn btn-accent" data-wa="Olá, Bernardo! Vi o projeto ${esc(p.name)} no seu site e quero algo parecido para o meu negócio." href="#" target="_blank" rel="noopener">Quero algo parecido</a>
      ${p.note ? `<span class="m-note">${esc(p.note)}</span>` : ''}
    </div>`;
  wireWhatsApp(mbody);
  $$('[data-v]', mbody).forEach((b) => b.addEventListener('click', () => {
    $('#mView', mbody).innerHTML = view(views[+b.dataset.v]);
    $$('[data-v]', mbody).forEach((x) => x.setAttribute('aria-current', x === b));
  }));
  mbody.scrollTop = 0;
}
function openModal(i) {
  lastFocus = document.activeElement;
  renderModal(i);
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  history.pushState({ modal: true }, ''); // o voltar do celular fecha os detalhes
  $('[data-close].btn', modal).focus();
}
function closeModal(fromHistory) {
  if (modal.hidden) return;
  modal.hidden = true; open = -1;
  document.body.style.overflow = '';
  if (!fromHistory && history.state?.modal) history.back();
  lastFocus?.focus?.({ preventScroll: true });
}
modal.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) closeModal(); });
$('#mPrev').addEventListener('click', () => { const i = (open - 1 + N) % N; renderModal(i); go(i); });
$('#mNext').addEventListener('click', () => { const i = (open + 1) % N; renderModal(i); go(i); });
addEventListener('popstate', () => closeModal(true));
document.addEventListener('keydown', (e) => {
  if (modal.hidden) { if (e.key === 'Escape' && !mmenu.hidden) setMenu(false); return; }
  if (e.key === 'Escape') closeModal();
  if (e.key === 'Tab') {
    const f = $$('a,button,[tabindex="0"]', modal).filter((el) => el.offsetParent);
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); }
    else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); }
  }
});

/* ---------- estúdio: monte seu projeto ---------- */
const sim = { type: 'site', feats: new Set(SIM.site.start), name: '', color: 0, custom: '#FF6B35', style: 'moderno', font: 'moderna', theme: 'light', device: 'desktop' };
const elTypes = $('#simTypes'), elFeats = $('#simFeats'), elName = $('#simName'), elColors = $('#simColors');
const screen = $('#simScreen'), term = $('#simTerm'), elUrl = $('#simUrl'), elPct = $('#simPct'), elBar = $('#simBar');
const elStatus = $('#simStatus'), elStatusBox = $('#simStatusBox'), elRun = $('#simRun'), elSend = $('#simSend');
let building = false;

elTypes.innerHTML = Object.entries(SIM).map(([k, t]) => `<button class="st-type" role="radio" data-type="${k}" aria-checked="${k === sim.type}">${ico(t.icon)}${esc(t.label)}</button>`).join('');
elColors.innerHTML = SIM_COLORS.map(([c, , n], k) => `<button class="st-color" type="button" role="radio" style="--c:${c}" data-c="${k}" aria-label="${n}" title="${n}" aria-checked="${k === 0}"></button>`).join('')
  + `<label class="st-color st-custom" role="radio" aria-checked="false" title="Escolher qualquer cor" data-c="-1"><input type="color" id="simCustom" value="${sim.custom}" aria-label="Escolher qualquer cor"></label>`;
const elStyles = $('#simStyles'), elFonts = $('#simFonts'), elTheme = $('#simTheme');
elStyles.innerHTML = SIM_STYLES.map((o) => `<button type="button" role="radio" data-style="${o.id}" aria-checked="${o.id === sim.style}">${esc(o.label)}</button>`).join('');
elFonts.innerHTML = SIM_FONTS.map((o) => `<button type="button" role="radio" data-font="${o.id}" aria-checked="${o.id === sim.font}" style="font-family:${o.css}" title="${esc(o.label)}">Aa</button>`).join('');
// cor do texto sobre a cor escolhida (claro ou escuro, pelo contraste)
const textOn = (hex) => { const n = parseInt(hex.slice(1), 16); const r = n >> 16, g = (n >> 8) & 255, b = n & 255; return (0.299 * r + 0.587 * g + 0.114 * b) > 160 ? '#0D2118' : '#FFFFFF'; };
const brand = () => (sim.color < 0 ? [sim.custom, textOn(sim.custom), `personalizada (${sim.custom.toUpperCase()})`] : SIM_COLORS[sim.color]);
const fontOf = () => SIM_FONTS.find((f) => f.id === sim.font);
const styleOf = () => SIM_STYLES.find((f) => f.id === sim.style);
const renderFeats = () => { elFeats.innerHTML = SIM[sim.type].features.map((f) => `<button class="st-chip" data-f="${esc(f)}" aria-pressed="${sim.feats.has(f)}">${ico('check')}${esc(f)}</button>`).join(''); };

const has = (f) => sim.feats.has(f);
const biz = () => sim.name || 'Seu Negócio';
const slug = () => (sim.name || 'seunegocio').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '') || 'seunegocio';

function log(html) {
  const l = document.createElement('div'); l.className = 'tl'; l.innerHTML = html;
  term.appendChild(l);
  while (term.children.length > 4) term.firstChild.remove();
}
const setPct = (p) => { elBar.style.width = `${p}%`; elPct.textContent = `${Math.round(p)}%`; };
const setStatus = (t, cls = '') => { elStatus.textContent = t; elStatusBox.className = `st-status ${cls}`; };

function draft() {
  const [b, bt] = brand();
  const n = esc(biz());
  let i = 0; const I = () => `style="--i:${i++}"`;
  let html = '';
  if (sim.type === 'site') {
    const cards = [];
    if (has('Galeria de fotos')) cards.push(`<div class="mk-card mk" ${I()}><b>Galeria</b><div class="mk-gal">${[0, 1, 2, 1, 2, 0].map((k) => `<i style="--k:${k}"></i>`).join('')}</div></div>`);
    if (has('Depoimentos')) cards.push(`<div class="mk-card mk" ${I()}><span class="mk-stars">${ico('star', 'fill').repeat(5)}</span><b>“Atendimento excelente!”</b>Mariana S.</div>`);
    if (has('Agendamento')) cards.push(`<div class="mk-card mk" ${I()}><b>${ico('calendar')} Agende online</b><div class="mk-cal">${[0, 0, 1, 0, 0, 0, 0, 0, 0, 0].map((o) => `<i class="${o ? 'on' : ''}"></i>`).join('')}</div></div>`);
    if (has('Blog')) cards.push(`<div class="mk-card mk" ${I()}><b>Blog</b>5 dicas para aproveitar melhor o seu dia</div>`);
    if (has('Mapa e endereço')) cards.push(`<div class="mk-card mk" ${I()}><b>Onde estamos</b><div class="mk-map">${ico('pin')}</div></div>`);
    html = `
      <div class="mk-nav mk" ${I()}><span class="mk-brand"><i></i>${n}</span><span class="mk-links"><span>Início</span><span>Serviços</span><span>Sobre</span></span><span class="mk-cta">Contato</span></div>
      <div class="mk-hero mk" ${I()}><div><span class="mk-kicker">Bem-vindo</span><div class="mk-h">${n}</div><p class="mk-p">Qualidade e atendimento que fazem a diferença no seu dia.</p>
        <div class="mk-btns">${has('Botão de WhatsApp') ? '<span class="mk-btn">Falar no WhatsApp</span>' : '<span class="mk-btn">Saiba mais</span>'}${has('Agendamento') ? '<span class="mk-btn alt">Agendar</span>' : ''}</div></div>
        <div class="mk-art"><i></i><i></i><i></i></div></div>
      <div class="mk-row">${cards.slice(0, 4).join('') || `<div class="mk-card mk" ${I()}><b>Sobre nós</b>Nossa história</div><div class="mk-card mk" ${I()}><b>Serviços</b>O que fazemos</div>`}</div>
      ${has('Botão de WhatsApp') ? `<span class="mk-wa mk" ${I()}><img src="https://cdn.simpleicons.org/whatsapp/FFFFFF" alt=""></span>` : ''}`;
  } else if (sim.type === 'sistema') {
    const menu = ['Início', ...SIM.sistema.features.filter(has).map((f) => ({ 'Cadastro de clientes': 'Clientes', 'Permissões por cargo': 'Equipe' }[f] || f))];
    const chart = has('Relatórios') || has('Financeiro');
    html = `<div class="mk-app">
      <div class="mk-side mk" ${I()}><span class="mk-brand"><i></i>${n}</span>${menu.map((m, k) => `<span class="${k === 0 ? 'on' : ''}">${esc(m)}</span>`).join('')}</div>
      <div class="mk-main">
        <div class="mk-hi mk" ${I()}><b>Olá, equipe</b><small>Hoje · tudo em dia</small></div>
        <div class="mk-kpis">
          <div class="mk-kpi mk" ${I()}><small>${has('Financeiro') ? 'Receita do mês' : 'Atendimentos'}</small><b>${has('Financeiro') ? 'R$ 12,4 mil' : '248'}</b> <em>+12%</em></div>
          <div class="mk-kpi mk" ${I()}><small>${has('Cadastro de clientes') ? 'Clientes' : 'Tarefas'}</small><b>86</b> <em>+5</em></div>
          <div class="mk-kpi mk" ${I()}><small>${has('Estoque') ? 'Itens em estoque' : has('Agenda') ? 'Agendados hoje' : 'Pendências'}</small><b>${has('Estoque') ? '1.032' : has('Agenda') ? '14' : '4'}</b></div>
        </div>
        ${chart ? `<div class="mk-chart mk" ${I()}>${[40, 62, 48, 75, 58, 88, 70, 95, 80].map((h, k) => `<i style="height:${h}%;--k:${k}"></i>`).join('')}</div>` : ''}
        <div class="mk-table">${[['Ana Souza', 'Ativo'], ['Carlos Lima', 'Em dia'], ['Júlia Reis', 'Novo']].map(([c, s]) => `<div class="mk-tr mk" ${I()}><b>${c}</b><span class="mk-pill">${s}</span></div>`).join('')}</div>
      </div></div>`;
  } else if (sim.type === 'loja') {
    const items = [['Especial da casa', '24,90'], ['Combo duplo', '32,00'], ['Clássico', '18,50'], ['Sobremesa', '12,90']];
    html = `
      <div class="mk-nav mk" ${I()}><span class="mk-brand"><i></i>${n}</span><span class="mk-search">${ico('search')} Buscar no cardápio</span></div>
      ${has('Cupons') ? `<div class="mk-banner mk" ${I()}><span>Cupom BEMVINDO · 10% OFF</span><small>${has('Entrega por região') ? 'Entrega grátis no centro' : 'Só hoje'}</small></div>` : ''}
      <div class="mk-cats mk" ${I()}><span>Todos</span><span>Mais pedidos</span><span>Bebidas</span>${has('Pagamento por Pix') ? '<span>Pague com Pix</span>' : ''}</div>
      <div class="mk-prods">${items.map(([t, v], k) => `<div class="mk-prod mk" ${I()}><i style="--k:${k % 3}"></i><b>${t}</b><span>R$ ${v}${has('Carrinho') ? '<u>+</u>' : ''}</span></div>`).join('')}</div>
      ${has('Carrinho') ? `<div class="mk-cart mk" ${I()}>${ico('cart')} Ver carrinho <b>2</b>${has('Pedidos no WhatsApp') ? ' · pedir no WhatsApp' : ''}</div>` : ''}`;
  } else {
    const msgs = [['in', 'Oi! Vocês abrem hoje?']];
    if (has('Atendimento automático')) msgs.push(['out', `Olá! Aqui é a ${biz()}. Hoje atendemos das 8h às 18h.`]);
    if (has('Respostas com IA')) msgs.push(['in', 'Tem horário no sábado?'], ['out ai', 'Tenho sim: 9h ou 10h30. Quer que eu reserve?']);
    if (has('Lembretes')) msgs.push(['out', 'Lembrete: seu horário é amanhã às 10h. Responda 1 para confirmar.']);
    if (has('Cobrança por Pix')) msgs.push(['out', 'Sua fatura vence hoje. Toque para copiar o Pix.']);
    if (has('Avisos em massa')) msgs.push(['out', 'Novidade da semana: condições especiais para clientes!']);
    if (has('Integração com planilhas')) msgs.push(['out', 'Pronto! Seus dados foram salvos na planilha.']);
    html = `<div class="mk-phone mk" ${I()}><div class="mk-chat-h"><i></i><div><b>${n}</b><small>online</small></div></div>
      <div class="mk-msgs">${msgs.slice(-5).map(([d, t], k) => `<div class="bubble ${d} mk" style="--i:${k * 4 + 2}">${esc(t)}<small>10:${pad(12 + k)}</small></div>`).join('')}<div class="bubble typing mk" style="--i:24"><i></i><i></i><i></i></div></div></div>`;
  }
  return `<div class="mk-root st-${sim.style} th-${sim.theme}" style="--b:${b};--bt:${bt};--hf:${fontOf().css}">${html}</div>`;
}

function message() {
  const feats = [...sim.feats];
  return `Olá, Bernardo! Vim pelo seu site e montei um projeto no estúdio:\n\n`
    + `• Tipo: ${SIM[sim.type].label}\n`
    + `• Recursos: ${feats.length ? feats.join(', ') : 'ainda não sei'}\n`
    + (sim.name ? `• Negócio: ${sim.name}\n` : '')
    + `• Cor da marca: ${brand()[2]}\n`
    + `• Estilo: ${styleOf().label} · Fonte: ${fontOf().label} · Tema ${sim.theme === 'dark' ? 'escuro' : 'claro'}\n`
    + `\nPodemos conversar sobre isso?`;
}

function refresh(redraw = true) {
  elUrl.textContent = `${slug()}.com.br`;
  elSend.href = wa(message());
  if (building) return;
  if (redraw) screen.innerHTML = draft();
  else $$('.mk-brand, .mk-h, .mk-chat-h b', screen).forEach((el) => { el.lastChild.textContent = biz(); });
}

elTypes.addEventListener('click', (e) => {
  const b = e.target.closest('[data-type]'); if (!b || building) return;
  sim.type = b.dataset.type; sim.feats = new Set(SIM[sim.type].start);
  $$('[data-type]', elTypes).forEach((x) => x.setAttribute('aria-checked', x === b));
  renderFeats(); refresh();
  log(`<span class="p">$</span> novo projeto <span class="ok">${esc(SIM[sim.type].label.toLowerCase())}</span>`);
});
elFeats.addEventListener('click', (e) => {
  const b = e.target.closest('[data-f]'); if (!b || building) return;
  const f = b.dataset.f, on = !sim.feats.has(f);
  on ? sim.feats.add(f) : sim.feats.delete(f);
  b.setAttribute('aria-pressed', on); refresh();
  log(on ? `<span class="ok">+</span> módulo <b>${esc(f)}</b> adicionado` : `<span class="w">−</span> módulo <b>${esc(f)}</b> removido`);
});
const pickColor = (b) => {
  sim.color = +b.dataset.c;
  $$('[data-c]', elColors).forEach((x) => x.setAttribute('aria-checked', x === b));
  refresh(); log(`<span class="p">~</span> cor da marca: <b>${esc(brand()[2].toLowerCase())}</b>`);
};
elColors.addEventListener('click', (e) => {
  const b = e.target.closest('[data-c]'); if (!b || building || b.dataset.c === '-1') return;
  pickColor(b);
});
const elCustom = $('#simCustom');
elCustom.addEventListener('input', () => {
  sim.custom = elCustom.value; elCustom.parentElement.style.setProperty('--c', sim.custom);
  if (building) return;
  sim.color = -1; $$('[data-c]', elColors).forEach((x) => x.setAttribute('aria-checked', x.dataset.c === '-1'));
  refresh();
});
elCustom.addEventListener('change', () => !building && log(`<span class="p">~</span> cor da marca: <b>${sim.custom.toUpperCase()}</b>`));
const segment = (el, attr, key, label) => el.addEventListener('click', (e) => {
  const b = e.target.closest(`[${attr}]`); if (!b || building) return;
  sim[key] = b.getAttribute(attr);
  $$(`[${attr}]`, el).forEach((x) => x.setAttribute('aria-checked', x === b));
  refresh(); log(`<span class="p">~</span> ${label}: <b>${esc((b.title || b.textContent || b.getAttribute('aria-label')).toLowerCase())}</b>`);
});
segment(elStyles, 'data-style', 'style', 'estilo');
segment(elFonts, 'data-font', 'font', 'fonte');
segment(elTheme, 'data-theme-opt', 'theme', 'tema');
// computador / celular / tela cheia
const simStage = $('.st-stage');
$$('[data-device]').forEach((b) => b.addEventListener('click', () => {
  sim.device = b.dataset.device;
  $$('[data-device]').forEach((x) => x.classList.toggle('on', x === b));
  screen.classList.toggle('phone', sim.device === 'phone');
  log(`<span class="p">~</span> visualizando no <b>${sim.device === 'phone' ? 'celular' : 'computador'}</b>`);
}));
const fullBtn = $('#simFull');
const setFull = (on) => {
  simStage.classList.toggle('max', on); document.documentElement.classList.toggle('lock', on);
  fullBtn.innerHTML = ico(on ? 'close' : 'expand'); fullBtn.setAttribute('aria-label', on ? 'Sair da tela cheia' : 'Tela cheia');
};
fullBtn.addEventListener('click', () => setFull(!simStage.classList.contains('max')));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && simStage.classList.contains('max')) setFull(false); });
let nameTimer;
elName.addEventListener('input', () => {
  sim.name = elName.value.trim(); refresh(false);
  clearTimeout(nameTimer);
  nameTimer = setTimeout(() => sim.name && log(`<span class="p">~</span> marca: <b>${esc(sim.name)}</b>`), 700);
});

async function build() {
  if (building) return;
  building = true; elRun.disabled = true; elRun.lastChild.textContent = 'Gerando...';
  elSend.classList.remove('ready');
  term.innerHTML = '';
  setStatus('construindo', 'busy'); setPct(0);
  log(`<span class="p">$</span> bf create "${esc(biz())}" --tipo ${sim.type}`);
  screen.classList.add('scan');
  screen.innerHTML = `<div class="mk-boot"><div><div class="mk-spin"></div><b>Preparando o projeto</b>${esc(SIM[sim.type].label)} para ${esc(biz())}</div></div>`;
  await sleep(700); setPct(12); log('<span class="ok">✓</span> estrutura e rotas criadas');
  await sleep(500); setPct(26); log(`<span class="ok">✓</span> identidade: ${esc(styleOf().label.toLowerCase())}, fonte ${esc(fontOf().label.toLowerCase())}`);
  building = false; screen.innerHTML = draft(); building = true;
  const feats = [...sim.feats];
  for (let k = 0; k < feats.length; k++) {
    await sleep(380);
    setPct(26 + ((k + 1) / Math.max(1, feats.length)) * 54);
    log(`<span class="ok">✓</span> módulo <b>${esc(feats[k])}</b>`);
  }
  await sleep(450); setPct(90); log('<span class="ok">✓</span> versão para celular ajustada');
  await sleep(500); setPct(100); log(`<span class="ok">✓</span> publicado em <b>${slug()}.com.br</b>`);
  screen.classList.remove('scan');
  setStatus('no ar · pronto para conversar', 'done');
  building = false; elRun.disabled = false; elRun.lastChild.textContent = 'Gerar de novo';
  elSend.classList.add('ready');
}
elRun.addEventListener('click', build);

renderFeats(); refresh(); setPct(0);
log('<span class="p">$</span> bf studio <span class="d">// escolha as opções ao lado</span>');
// roda sozinho a primeira vez que aparece na tela
const studioIO = new IntersectionObserver((es) => { if (es[0].isIntersecting) { studioIO.disconnect(); build(); } }, { threshold: 0.45 });
studioIO.observe($('#studio'));

/* ---------- tecnologias ---------- */
if ($('#stack')) $('#stack').innerHTML = SKILLS.map((s) => `<div class="stack-col"><h3>${esc(s.title)}</h3><ul>${s.items.map((t) => `<li class="tag">${esc(t)}</li>`).join('')}</ul></div>`).join('');

/* ---------- ícones de programação flutuando nos cantos do contato ---------- */
(() => {
  const D = [
    ['i', 'code', '3%', '14%', 30, 'float', 7, 0], ['logo', 'react', '9%', '38%', 26, 'float', 8, -2], ['i', 'braces', '7%', '84%', 26, 'float', 6, -3], ['logo', 'nextdotjs', '93%', '12%', 26, 'float', 7, -1], ['i', 'terminal', '95%', '52%', 28, 'float', 6.5, -2], ['logo', 'nodedotjs', '89%', '74%', 26, 'float', 8.5, -5], ['i', 'git', '96%', '90%', 24, 'float', 7, -1],
    ['logo', 'typescript', '5%', '0', 22, 'fall', 26, -4], ['i', 'cursor', '91%', '0', 20, 'fall', 22, -11], ['logo', 'postgresql', '13%', '0', 20, 'fall', 30, -17], ['i', 'spark', '86%', '0', 16, 'fall', 24, -2],
  ];
  $('#decor').innerHTML = D.map(([t, v, x, y, s, a, dur, del], k) => {
    const inner = t === 'i' ? ico(v) : t === 'logo' ? `<img src="https://cdn.simpleicons.org/${v}/5E8A6E" alt="">` : v;
    const size = s ? `width:${s}px;height:${s}px;` : '';
    const left = parseFloat(x) > 50 ? `right:${100 - parseFloat(x)}%` : `left:${x}`;
    return `<span class="dc dc-${a} ${t === 'c' ? 'code' : ''} ${k % 2 ? 'hide-sm' : ''}" style="${left};${a === 'float' ? `top:${y};` : ''}${size}--dur:${dur}s;--del:${del}s;--rot:${k % 2 ? -8 : 8}deg">${inner}</span>`;
  }).join('');
})();

/* ---------- formulário de contato ---------- */
let lastNeed = '';
$('#needs').addEventListener('click', (e) => {
  const b = e.target.closest('[data-tipo]'); if (!b) return;
  const f = $('#form');
  $$('[data-tipo]', $('#needs')).forEach((x) => x.setAttribute('aria-pressed', x === b));
  const r = f.querySelector(`input[name="tipo"][value="${b.dataset.tipo}"]`); if (r) r.checked = true;
  if (!f.msg.value.trim() || f.msg.value === lastNeed) { f.msg.value = b.dataset.msg; lastNeed = b.dataset.msg; }
  f.classList.remove('flash'); void f.offsetWidth; f.classList.add('flash');
  if (innerWidth < 980) f.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  (f.nome.value.trim() ? f.msg : f.nome).focus({ preventScroll: true });
});
$('#form').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target, nome = f.nome.value.trim(), msg = f.msg.value.trim();
  f.nome.classList.toggle('err', !nome); f.msg.classList.toggle('err', !msg);
  const note = $('#formNote');
  if (!nome || !msg) { note.textContent = 'Preencha seu nome e conte um pouco da ideia.'; (nome ? f.msg : f.nome).focus(); return; }
  window.open(wa(`Olá, Bernardo! Vim pelo seu site.\n\nMeu nome é ${nome}.\nO que preciso: ${f.tipo.value}\n\n${msg}`), '_blank', 'noopener');
  note.textContent = 'Abrimos o WhatsApp com a sua mensagem. É só enviar!';
});

/* ---------- aparecer ao rolar ---------- */
const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
$$('.reveal').forEach((el) => io.observe(el));

/* ---------- projetos: o palco escuro some suavemente ao sair (sem mancha sobre o fundo claro) ---------- */
(() => {
  const st = document.getElementById('stage'), work = document.getElementById('projetos');
  if (!st || !work) return;
  let tick = false;
  const upd = () => {
    tick = false;
    const vh = innerHeight, b = work.getBoundingClientRect().bottom;
    const o = Math.max(0, Math.min(1, (b - vh * 0.62) / (vh * 0.38)));
    st.style.opacity = o.toFixed(3);
    st.style.visibility = o === 0 ? 'hidden' : '';
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
  addEventListener('resize', upd);
  upd();
})();

/* ---------- estúdio: abas e exemplos prontos ---------- */
(() => {
  const tabs = $$('[data-tab]'), panes = $$('.st-pane');
  tabs.forEach((b) => b.addEventListener('click', () => {
    tabs.forEach((x) => x.setAttribute('aria-selected', x === b));
    panes.forEach((p) => { p.hidden = p.dataset.pane !== b.dataset.tab; });
  }));
  const PRE = {
    restaurante: { type: 'loja', feats: ['Carrinho', 'Pagamento por Pix', 'Pedidos no WhatsApp', 'Entrega por região'], name: 'Cantina da Praça', color: 2, style: 'ousado', font: 'moderna', theme: 'light' },
    clinica: { type: 'site', feats: ['Botão de WhatsApp', 'Agendamento', 'Depoimentos', 'Mapa e endereço'], name: 'Clínica Bem Viver', color: 5, style: 'elegante', font: 'classica', theme: 'light' },
    moda: { type: 'loja', feats: ['Carrinho', 'Cupons', 'Pagamento por Pix'], name: 'Ateliê Flor', color: 6, style: 'minimal', font: 'classica', theme: 'light' },
    escritorio: { type: 'sistema', feats: ['Cadastro de clientes', 'Financeiro', 'Relatórios', 'Agenda'], name: 'Escritório Prime', color: 1, style: 'moderno', font: 'suave', theme: 'dark' },
  };
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const random = () => {
    const type = pick(Object.keys(SIM)), all = SIM[type].features;
    return { type, feats: all.filter(() => Math.random() > 0.45).slice(0, 4), name: pick(['Café Aurora', 'Studio Vértice', 'Pet Feliz', 'Doce Encanto', 'Oficina Max', 'Bella Pele']), color: Math.floor(Math.random() * SIM_COLORS.length), style: pick(SIM_STYLES).id, font: pick(SIM_FONTS).id, theme: Math.random() > 0.6 ? 'dark' : 'light' };
  };
  const mark = (sel, attr, val) => $$(sel).forEach((x) => x.setAttribute('aria-checked', x.getAttribute(attr) === String(val)));
  $('#simPresets').addEventListener('click', (e) => {
    const b = e.target.closest('[data-preset]'); if (!b || building) return;
    const c = b.dataset.preset === 'random' ? random() : PRE[b.dataset.preset];
    Object.assign(sim, { type: c.type, feats: new Set(c.feats), name: c.name, color: c.color, style: c.style, font: c.font, theme: c.theme });
    elName.value = c.name;
    mark('#simTypes [data-type]', 'data-type', c.type);
    mark('#simColors [data-c]', 'data-c', c.color);
    mark('#simStyles [data-style]', 'data-style', c.style);
    mark('#simFonts [data-font]', 'data-font', c.font);
    mark('#simTheme [data-theme-opt]', 'data-theme-opt', c.theme);
    $$('#simPresets [data-preset]').forEach((x) => x.classList.toggle('on', x === b));
    renderFeats();
    build();
  });
})();

/* ---------- início: leve movimento com o mouse (computador) ---------- */
(() => {
  if (reduce || !matchMedia('(pointer:fine)').matches) return;
  const hero = $('#top'); let raf = 0, x = 0, y = 0;
  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    x = (e.clientX - r.left) / r.width - 0.5; y = (e.clientY - r.top) / r.height - 0.5;
    if (!raf) raf = requestAnimationFrame(() => { raf = 0; hero.style.setProperty('--mx', x.toFixed(3)); hero.style.setProperty('--my', y.toFixed(3)); });
  });
  hero.addEventListener('pointerleave', () => { hero.style.setProperty('--mx', 0); hero.style.setProperty('--my', 0); });
})();
