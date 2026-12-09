'use strict';

/* ================== Данные ================== */

const TIMES = [
  { label: 'Старт', d: 0 },
  { label: '1 день', d: 1 },
  { label: '1 неделя', d: 7 },
  { label: '1 месяц', d: 30 },
  { label: '6 месяцев', d: 182 },
  { label: '1 год', d: 365 },
  { label: '3 года', d: 1095 },
  { label: '5 лет', d: 1825 },
  { label: '10 лет', d: 3650 },
  { label: '20 лет', d: 7300 },
];

const START_AGE = 16;
const PHONE_PRICE = 25000; // сом

const ORGANS = [
  { key: 'lungs', name: 'Лёгкие' },
  { key: 'heart', name: 'Сердце и сосуды' },
  { key: 'liver', name: 'Печень' },
  { key: 'brain', name: 'Мозг и нервы' },
  { key: 'skin', name: 'Кожа' },
  { key: 'teeth', name: 'Зубы' },
];

// [максимальный вред %, скорость (в годах: чем меньше, тем быстрее)]
const SUBS = {
  cig: {
    name: 'Сигареты', icon: '🚬', perDay: 150,
    dmg: { lungs: [80, 6], heart: [55, 8], liver: [6, 10], brain: [35, 0.15], skin: [55, 5], teeth: [85, 2] },
    life: [10, 12],
    facts: [
      { d: 1, t: 'Угарный газ из дыма попадает в кровь — органам меньше кислорода, сердце бьётся чаще.' },
      { d: 7, t: 'Хуже чувствуются вкус и запах. Никотин уже тянет закурить снова.' },
      { d: 30, t: 'Кашель по утрам, одышка на лестнице. Появилась зависимость.' },
      { d: 182, t: 'Желтеют пальцы и зубы, неприятный запах изо рта и от одежды.' },
      { d: 365, t: 'Частые простуды и бронхит. В лёгких копится смола — они темнеют.' },
      { d: 1095, t: 'Выносливость упала: на физре тяжело бегать. Кожа сереет.' },
      { d: 1825, t: 'Хронический бронхит, ранние морщины, проблемы с дёснами.' },
      { d: 3650, t: 'Риск инфаркта и инсульта в 2–4 раза выше, чем у некурящих.' },
      { d: 7300, t: 'Риск рака лёгких в 15–30 раз выше. Может развиться ХОБЛ — болезнь, при которой трудно дышать.' },
    ],
  },
  vape: {
    name: 'Вейп / HQD', icon: '💨', perDay: 200,
    dmg: { lungs: [50, 5], heart: [35, 8], liver: [4, 10], brain: [45, 0.1], skin: [20, 6], teeth: [45, 3] },
    life: [4, 12],
    facts: [
      { d: 1, t: 'В одной одноразке бывает столько никотина, сколько в нескольких пачках сигарет.' },
      { d: 7, t: 'Подростковый мозг привыкает к никотину очень быстро.' },
      { d: 30, t: 'Зависимость: без затяжки — раздражительность, тревога, трудно сосредоточиться.' },
      { d: 182, t: 'Сухость и першение в горле, кашель, кровоточат дёсны.' },
      { d: 365, t: 'Хуже память и внимание: мозг развивается до 25 лет, а никотин ему мешает.' },
      { d: 1095, t: 'Дыхательные пути воспалены, чаще бронхиты. Известны случаи тяжёлого поражения лёгких (EVALI).' },
      { d: 3650, t: 'Что будет через 10–20 лет, учёные ещё не знают — вейпящие ставят опыт на себе.' },
    ],
  },
  alc: {
    name: 'Алкоголь', icon: '🍺', perDay: 200,
    dmg: { lungs: [6, 10], heart: [45, 8], liver: [85, 6], brain: [55, 4], skin: [40, 4], teeth: [20, 6] },
    life: [8, 10],
    facts: [
      { d: 1, t: 'Хуже реакция и координация, легко попасть в драку или аварию.' },
      { d: 7, t: 'Плохой сон, наутро болит голова, тяжело учиться.' },
      { d: 30, t: 'Лицо отекает, появляется привычка «расслабляться» только так.' },
      { d: 365, t: 'Страдает память, растёт привыкание — нужно всё больше.' },
      { d: 1825, t: 'Ожирение печени (гепатоз), повышенное давление, лишний вес.' },
      { d: 3650, t: 'Печень покрывается рубцами (фиброз), сердце работает с перебоями.' },
      { d: 7300, t: 'Риск цирроза печени и рака рта, горла, печени, кишечника.' },
    ],
  },
  drugs: {
    name: 'Наркотики', icon: '💊', perDay: 700,
    dmg: { lungs: [35, 3], heart: [65, 3], liver: [60, 3], brain: [90, 1.5], skin: [70, 1.5], teeth: [80, 1.5] },
    life: [20, 4],
    facts: [
      { d: 1, t: 'Передозировка возможна даже с первого раза. Никто не знает, что на самом деле в дозе.' },
      { d: 7, t: 'Сильная зависимость может появиться очень быстро.' },
      { d: 30, t: 'Ломка, тревога, бессонница. Проблемы с семьёй, учёбой и законом.' },
      { d: 182, t: 'Резкая потеря веса, язвы на коже, разрушаются зубы.' },
      { d: 365, t: 'Повреждается мозг: психозы, депрессия, провалы в памяти.' },
      { d: 1825, t: 'Сердце, печень и почки изношены. Высокий риск ВИЧ и гепатита.' },
      { d: 3650, t: 'Многие не доживают до этого срока из-за передозировок и болезней.' },
    ],
  },
};
const SUB_KEYS = ['cig', 'vape', 'alc', 'drugs'];

const HEALTHY_FACTS = [
  { d: 0, t: 'Здоровый человек без вредных привычек.' },
  { d: 7, t: 'Хорошо спит, много энергии на учёбу и спорт.' },
  { d: 182, t: 'Лёгкие чистые, выносливость растёт, кожа и зубы в порядке.' },
  { d: 1825, t: 'Сэкономленные деньги — на путешествия, учёбу и мечты.' },
  { d: 7300, t: 'В 36 лет здоров и выглядит моложе сверстников с вредными привычками.' },
];

/* ================== Модель ================== */

function organDamage(habits, y) {
  const out = {};
  for (const o of ORGANS) {
    let keep = 1 - Math.min(0.4 * y, 8) / 100; // естественное взросление
    for (const k of habits) {
      const [max, tau] = SUBS[k].dmg[o.key];
      keep *= 1 - (max * (1 - Math.exp(-y / tau))) / 100;
    }
    out[o.key] = (1 - keep) * 100;
  }
  return out;
}
function level(k, organ, habits, y) {
  if (!habits.includes(k)) return 0;
  const [, tau] = SUBS[k].dmg[organ];
  return 1 - Math.exp(-y / tau);
}

function compute(p, days) {
  const y = days / 365;
  const h = p.habits;
  const dmg = organDamage(h, y);
  const vals = ORGANS.map(o => dmg[o.key]);
  const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
  const health = Math.max(0, Math.round(100 - (0.6 * avg + 0.4 * Math.max(...vals))));
  let life = 0, money = 0;
  for (const k of h) {
    const [m, tau] = SUBS[k].life;
    life += m * (1 - Math.exp(-y / tau));
    money += SUBS[k].perDay * days;
  }
  return {
    y, dmg, health, life: Math.min(life, 35), money,
    tar: level('cig', 'lungs', h, y),
    vape: level('vape', 'lungs', h, y),
    alc: level('alc', 'liver', h, y),
    drugs: level('drugs', 'skin', h, y),
  };
}

/* ================== Утилиты ================== */

const NS = 'http://www.w3.org/2000/svg';
function el(tag, attrs, parent) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs || {}) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
function hex(c) { return [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)); }
function mix(a, b, t) {
  t = Math.max(0, Math.min(1, t));
  const A = hex(a), B = hex(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('');
}
function healthColor(v) { // v: 0..100 здоровья
  return v > 60 ? mix('#e6b123', '#2fae5b', (v - 60) / 40) : mix('#d9363e', '#e6b123', v / 60);
}
function rnd(seed) { // детерминированный генератор
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}
function fmt(n) { return Math.round(n).toLocaleString('ru-RU'); }
function yearsWord(n) {
  const a = Math.abs(n) % 100, b = a % 10;
  if (a > 10 && a < 20) return 'лет';
  if (b === 1) return 'год';
  if (b >= 2 && b <= 4) return 'года';
  return 'лет';
}

/* ================== Лёгкие (SVG) ================== */

const LUNG_L = 'M148,112 C118,96 72,102 48,150 C24,202 22,292 42,332 C58,354 104,348 126,332 C146,316 147,250 147,190 Z';
const LUNG_R = 'M172,112 C202,96 248,102 272,150 C296,202 298,292 278,332 C262,354 216,350 196,334 C184,324 178,300 186,282 C176,270 173,230 173,190 Z';

let lungUid = 0;
function createLungs(svg) {
  const id = 'lc' + (lungUid++);
  svg.setAttribute('viewBox', '0 0 320 370');
  const defs = el('defs', {}, svg);
  const clip = el('clipPath', { id }, defs);
  el('path', { d: LUNG_L }, clip);
  el('path', { d: LUNG_R }, clip);

  const g = el('g', { class: 'lungs-breath' }, svg);
  // трахея
  el('rect', { x: 151, y: 14, width: 18, height: 100, rx: 8, fill: '#e8b9a6', stroke: '#c58f7c', 'stroke-width': 2 }, g);
  for (let i = 0; i < 7; i++) el('line', { x1: 152, x2: 168, y1: 26 + i * 12, y2: 26 + i * 12, stroke: '#c58f7c', 'stroke-width': 2 }, g);

  const tissueL = el('path', { d: LUNG_L, class: 'tissue' }, g);
  const tissueR = el('path', { d: LUNG_R, class: 'tissue' }, g);

  const inner = el('g', { 'clip-path': `url(#${id})` }, g);
  // покраснение (воспаление)
  const red = el('g', { class: 'fade', opacity: 0 }, inner);
  el('path', { d: LUNG_L, fill: '#d9434e' }, red);
  el('path', { d: LUNG_R, fill: '#d9434e' }, red);

  // бронхи
  const br = el('g', { fill: 'none', 'stroke-linecap': 'round', class: 'bronchi' }, inner);
  const bronchi = [
    'M160,112 C150,130 130,140 110,160', 'M110,160 C95,175 80,200 70,230', 'M110,160 C110,190 105,230 100,270',
    'M70,230 C62,250 60,280 62,310', 'M100,270 C95,290 100,310 108,325', 'M110,160 C90,165 70,170 58,185',
    'M160,112 C170,130 190,140 210,160', 'M210,160 C225,175 240,200 250,230', 'M210,160 C210,190 215,230 220,270',
    'M250,230 C258,250 260,280 258,310', 'M220,270 C225,290 222,310 214,322', 'M210,160 C230,165 250,170 262,185',
  ];
  const brPaths = bronchi.map((d, i) => el('path', { d, 'stroke-width': i % 6 === 0 ? 7 : 4 }, br));

  // точки смолы
  const r = rnd(7);
  const tarDots = [];
  for (let i = 0; i < 140; i++) {
    const left = i % 2 === 0;
    const x = left ? 30 + r() * 120 : 170 + r() * 120;
    const yy = 105 + r() * 245;
    const rad = 2 + r() * 5;
    tarDots.push(el('circle', { cx: x, cy: yy, r: rad, fill: r() > 0.5 ? '#2a2020' : '#4b3a2c', opacity: 0, class: 'fade' }, inner));
  }
  // пузыри-«дыры» (эмфизема)
  const holes = [];
  for (let i = 0; i < 14; i++) {
    const left = i % 2 === 0;
    holes.push(el('circle', {
      cx: left ? 50 + r() * 85 : 185 + r() * 85, cy: 140 + r() * 190, r: 7 + r() * 9,
      fill: '#1d1616', stroke: '#6a5555', 'stroke-width': 2, opacity: 0, class: 'fade',
    }, inner));
  }
  // воспаления от вейпа
  const vapeDots = [];
  for (let i = 0; i < 50; i++) {
    const left = i % 2 === 0;
    vapeDots.push(el('circle', {
      cx: left ? 34 + r() * 112 : 174 + r() * 112, cy: 110 + r() * 235, r: 3 + r() * 4,
      fill: '#fff4d6', stroke: '#e06a5f', 'stroke-width': 1.5, opacity: 0, class: 'fade',
    }, inner));
  }
  // опухоль
  const tumor = el('g', { opacity: 0, class: 'fade' }, inner);
  el('path', { d: 'M82,238 C74,222 92,208 104,216 C118,206 132,222 124,236 C134,250 116,264 104,256 C90,266 74,252 82,238 Z', fill: '#c9b8a6', stroke: '#7d6450', 'stroke-width': 3 }, tumor);
  el('circle', { cx: 100, cy: 236, r: 6, fill: '#9c836c' }, tumor);

  // обводка
  el('path', { d: LUNG_L, fill: 'none', stroke: '#9c5d64', 'stroke-width': 3 }, g);
  el('path', { d: LUNG_R, fill: 'none', stroke: '#9c5d64', 'stroke-width': 3 }, g);

  const tumorLabel = el('text', { x: 104, y: 288, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 700, fill: '#fff', opacity: 0, class: 'fade', stroke: '#3b2a2a', 'stroke-width': 4, 'paint-order': 'stroke' }, svg);
  tumorLabel.textContent = 'опухоль';

  return function update(s) {
    const tar = s.tar;
    const drugsL = s.drugs * 0.35;
    let color = mix('#f4a3ad', '#a7838a', Math.min(1, tar * 1.6));
    color = mix(color, '#3e3133', Math.max(0, tar - 0.55) * 1.8);
    color = mix(color, '#b9a3a3', drugsL);
    tissueL.style.fill = color;
    tissueR.style.fill = color;
    red.setAttribute('opacity', (s.vape * 0.4 + tar * 0.1).toFixed(2));
    const brColor = mix(mix('#c8606e', '#3a2a2a', tar), '#b03040', s.vape * 0.5);
    brPaths.forEach(p => p.setAttribute('stroke', brColor));
    const nTar = Math.round(tar * tarDots.length);
    tarDots.forEach((d, i) => d.setAttribute('opacity', i < nTar ? 0.85 : 0));
    const nHole = Math.round(Math.max(0, tar - 0.55) / 0.45 * holes.length);
    holes.forEach((d, i) => d.setAttribute('opacity', i < nHole ? 0.9 : 0));
    const nV = Math.round(s.vape * vapeDots.length);
    vapeDots.forEach((d, i) => d.setAttribute('opacity', i < nV ? 0.95 : 0));
    const tum = tar > 0.85 ? 1 : 0;
    tumor.setAttribute('opacity', tum);
    tumorLabel.setAttribute('opacity', tum);
    // дыхание: чем хуже лёгкие, тем чаще и мельче
    const lungHealth = 100 - s.dmg.lungs;
    g.style.setProperty('--amp', (1 + 0.065 * lungHealth / 100).toFixed(3));
    g.style.setProperty('--dur', (1.6 + 2.2 * lungHealth / 100).toFixed(2) + 's');
  };
}

/* ================== Человек (SVG) ================== */

function createPerson(svg, shirt) {
  svg.setAttribute('viewBox', '0 0 280 500');
  // ноги
  el('rect', { x: 104, y: 330, width: 32, height: 140, rx: 12, fill: '#3b4a6b' }, svg);
  el('rect', { x: 144, y: 330, width: 32, height: 140, rx: 12, fill: '#3b4a6b' }, svg);
  el('ellipse', { cx: 118, cy: 474, rx: 24, ry: 10, fill: '#2a2d35' }, svg);
  el('ellipse', { cx: 162, cy: 474, rx: 24, ry: 10, fill: '#2a2d35' }, svg);

  const armL = el('rect', { y: 186, width: 24, height: 128, rx: 12, fill: shirt }, svg);
  const armR = el('rect', { y: 186, width: 24, height: 128, rx: 12, fill: shirt }, svg);
  const handL = el('circle', { cy: 320, r: 14, class: 'skin' }, svg);
  const handR = el('circle', { cy: 320, r: 14, class: 'skin' }, svg);

  const torso = el('rect', { y: 172, height: 170, rx: 30, fill: shirt }, svg);
  const belly = el('ellipse', { cx: 140, cy: 292, rx: 0, ry: 0, fill: shirt }, svg);
  const neck = el('rect', { x: 126, y: 138, width: 28, height: 40, rx: 8, class: 'skin' }, svg);

  // голова
  const earL = el('circle', { cx: 86, cy: 98, r: 11, class: 'skin' }, svg);
  const earR = el('circle', { cx: 194, cy: 98, r: 11, class: 'skin' }, svg);
  const head = el('ellipse', { cx: 140, cy: 95, rx: 55, ry: 58, class: 'skin' }, svg);
  const cheeks = el('g', { class: 'fade', opacity: 0 }, svg);
  el('ellipse', { cx: 110, cy: 118, rx: 13, ry: 8, fill: '#e0565f' }, cheeks);
  el('ellipse', { cx: 170, cy: 118, rx: 13, ry: 8, fill: '#e0565f' }, cheeks);
  const hair = el('path', { d: 'M84,96 C78,30 202,30 196,96 C192,70 170,52 140,56 C112,52 88,68 84,96 Z', class: 'tint' }, svg);

  const wrinkles = el('g', { fill: 'none', stroke: '#8a6650', 'stroke-width': 2, 'stroke-linecap': 'round', class: 'fade', opacity: 0 }, svg);
  ['M116,66 Q140,60 164,66', 'M120,74 Q140,69 160,74', 'M98,90 L92,86', 'M98,96 L91,96', 'M182,90 L188,86', 'M182,96 L189,96',
    'M118,112 Q114,124 120,132', 'M162,112 Q166,124 160,132'].forEach(d => el('path', { d }, wrinkles));

  const circles = el('g', { class: 'fade', opacity: 0 }, svg);
  el('ellipse', { cx: 120, cy: 104, rx: 13, ry: 6, fill: '#6b4a5a' }, circles);
  el('ellipse', { cx: 160, cy: 104, rx: 13, ry: 6, fill: '#6b4a5a' }, circles);

  const eyeW1 = el('ellipse', { cx: 120, cy: 92, rx: 10, ry: 7.5, class: 'tint' }, svg);
  const eyeW2 = el('ellipse', { cx: 160, cy: 92, rx: 10, ry: 7.5, class: 'tint' }, svg);
  el('circle', { cx: 121, cy: 92, r: 4.8, fill: '#3b2a20' }, svg);
  el('circle', { cx: 161, cy: 92, r: 4.8, fill: '#3b2a20' }, svg);
  el('path', { d: 'M108,78 Q120,72 132,78', fill: 'none', stroke: '#3b2a20', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, svg);
  el('path', { d: 'M148,78 Q160,72 172,78', fill: 'none', stroke: '#3b2a20', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, svg);
  el('path', { d: 'M140,96 Q134,110 140,112', fill: 'none', stroke: '#a8775c', 'stroke-width': 2.5, 'stroke-linecap': 'round' }, svg);
  const nose = el('circle', { cx: 140, cy: 109, r: 6, fill: '#d6454f', class: 'fade', opacity: 0 }, svg);

  const mouth = el('path', { stroke: '#6b2a2a', 'stroke-width': 2.5, 'stroke-linejoin': 'round', class: 'tint' }, svg);

  const sores = el('g', { class: 'fade', opacity: 0 }, svg);
  [[104, 72], [176, 120], [126, 138], [168, 70], [100, 112], [154, 136]].forEach(([x, y]) =>
    el('circle', { cx: x, cy: y, r: 4, fill: '#a3473b', stroke: '#e07a62', 'stroke-width': 1.5 }, sores));

  // предметы в руках
  const itemR = el('g', {}, svg);
  const itemL = el('g', {}, svg);

  const cig = el('g', {}, itemR);
  el('rect', { x: 0, y: -4, width: 34, height: 7, rx: 2, fill: '#f5f1e8', stroke: '#bbb', 'stroke-width': 1 }, cig);
  el('rect', { x: 0, y: -4, width: 10, height: 7, rx: 2, fill: '#d79a4a' }, cig);
  el('rect', { x: 32, y: -4, width: 4, height: 7, rx: 1, fill: '#f05a24' }, cig);
  const vape = el('g', {}, itemR);
  el('rect', { x: 2, y: -26, width: 15, height: 40, rx: 6, fill: '#7b5cff' }, vape);
  el('rect', { x: 5, y: -34, width: 9, height: 10, rx: 3, fill: '#2b2b33' }, vape);
  el('rect', { x: 4, y: -12, width: 11, height: 4, fill: '#c6b8ff' }, vape);
  const smoke = el('g', { class: 'smoke' }, itemR);
  for (let i = 0; i < 3; i++) el('circle', { cx: 0, cy: 0, r: 7, fill: '#bdbdbd' }, smoke);

  const bottle = el('g', {}, itemL);
  el('path', { d: 'M-8,-6 L-8,-26 L-4,-32 L-4,-42 L4,-42 L4,-32 L8,-26 L8,-6 Q8,14 0,14 Q-8,14 -8,-6 Z', fill: '#7b4a1c', stroke: '#4b2a0c', 'stroke-width': 2 }, bottle);
  el('rect', { x: -7, y: -22, width: 14, height: 12, fill: '#f0d58a' }, bottle);
  const pills = el('g', {}, itemL);
  el('rect', { x: -16, y: -8, width: 18, height: 9, rx: 4.5, fill: '#e2484f' }, pills);
  el('rect', { x: -7, y: -8, width: 9, height: 9, rx: 0, fill: '#f6f6f6' }, pills);
  el('rect', { x: 0, y: 2, width: 18, height: 9, rx: 4.5, fill: '#3e8ed0' }, pills);
  el('rect', { x: 9, y: 2, width: 9, height: 9, fill: '#f6f6f6' }, pills);

  const cough = el('g', { class: 'cough', opacity: 0 }, svg);
  el('rect', { x: 176, y: 22, width: 96, height: 36, rx: 18, fill: '#fff', stroke: '#1f2430', 'stroke-width': 2.5 }, cough);
  const ct = el('text', { x: 224, y: 46, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 800, fill: '#1f2430' }, cough);
  ct.textContent = 'кхе-кхе!';
  const coughWrap = el('g', { class: 'fade', opacity: 0 }, svg);
  coughWrap.appendChild(cough);
  cough.removeAttribute('opacity');

  const skinParts = [handL, handR, neck, earL, earR, head];

  return function update(s, habits) {
    const sk = s.dmg.skin / 100;
    // цвет кожи: здоровый → бледно-серый / желтоватый
    let skin = mix('#f2c29b', '#cdb59c', sk * 1.3);
    skin = mix(skin, '#b9b0a2', s.drugs * 0.6);
    skinParts.forEach(p => { p.style.fill = skin; });
    handR.style.fill = habits.includes('cig') ? mix(skin, '#d9b24a', s.tar * 0.8) : skin;
    head.setAttribute('rx', (55 + s.alc * 6 - s.drugs * 7).toFixed(1));

    hair.style.fill = mix('#5a3a22', '#8d8a86', Math.min(1, s.y / 40 + sk * 0.35 + s.drugs * 0.3));
    wrinkles.setAttribute('opacity', Math.min(1, sk * 1.1 + s.y / 60).toFixed(2));
    circles.setAttribute('opacity', Math.min(0.9, sk * 0.6 + s.drugs * 0.6 + s.alc * 0.4 + s.dmg.brain / 250).toFixed(2));
    cheeks.setAttribute('opacity', (s.alc * 0.55).toFixed(2));
    nose.setAttribute('opacity', (s.alc * 0.6).toFixed(2));
    sores.setAttribute('opacity', Math.max(0, s.drugs * 1.2 - 0.2).toFixed(2));
    const eyeC = mix('#ffffff', '#f2a3a3', Math.max(s.alc * 0.7, s.drugs * 0.9, s.vape * 0.25));
    eyeW1.style.fill = eyeC; eyeW2.style.fill = eyeC;

    // настроение
    const m = (s.health - 55) / 45; // 1 = улыбка, -1 = грусть
    const yy = 126;
    mouth.setAttribute('d', `M118,${yy} Q140,${yy + 16 * m} 162,${yy} Q140,${yy + 5 * m} 118,${yy} Z`);
    mouth.style.fill = mix('#ffffff', '#b98d3c', s.dmg.teeth / 100 * 1.1);

    // фигура
    const w = 112 - s.drugs * 30 + s.alc * 8;
    torso.setAttribute('x', 140 - w / 2); torso.setAttribute('width', w);
    belly.setAttribute('rx', s.alc * 46); belly.setAttribute('ry', s.alc * 36);
    const lx = 140 - w / 2 - 22, rx = 140 + w / 2 - 2;
    armL.setAttribute('x', lx); armR.setAttribute('x', rx);
    handL.setAttribute('cx', lx + 12); handR.setAttribute('cx', rx + 12);
    itemR.setAttribute('transform', `translate(${rx + 14},318)`);
    itemL.setAttribute('transform', `translate(${lx + 12},318)`);

    const hasCig = habits.includes('cig'), hasVape = habits.includes('vape');
    cig.style.display = hasCig ? '' : 'none';
    vape.style.display = hasVape && !hasCig ? '' : 'none';
    smoke.style.display = hasCig || hasVape ? '' : 'none';
    smoke.setAttribute('transform', hasCig ? 'translate(36,-2)' : 'translate(9,-36)');
    smoke.querySelectorAll('circle').forEach(c => c.setAttribute('fill', hasCig ? '#9a9a9a' : '#e4e4ee'));
    const hasAlc = habits.includes('alc');
    bottle.style.display = hasAlc ? '' : 'none';
    pills.style.display = habits.includes('drugs') && !hasAlc ? '' : 'none';

    coughWrap.setAttribute('opacity', s.dmg.lungs > 30 ? 1 : 0);
  };
}

/* ================== Интерфейс ================== */

const people = [
  { name: 'Человек 1', accent: '#1d9a8a', shirt: '#3fb0a0', habits: [] },
  { name: 'Человек 2', accent: '#e0662f', shirt: '#f08a4b', habits: ['cig'] },
];
let tIndex = 0;

function buildPanel(p, idx) {
  const panel = document.createElement('section');
  panel.className = 'panel';
  panel.style.setProperty('--accent', p.accent);
  panel.innerHTML = `
    <div class="panel-top">
      <div class="pname">${p.name}</div>
      <div class="habits">
        <button class="habit healthy" data-k="none"><span class="ic">💪</span>Здоровый</button>
        ${SUB_KEYS.map(k => `<button class="habit" data-k="${k}"><span class="ic">${SUBS[k].icon}</span>${SUBS[k].name}</button>`).join('')}
      </div>
    </div>
    <div class="panel-mid">
      <div class="person-box"><div class="box-label">Внешний вид</div><svg class="person"></svg></div>
      <div class="lungs-box"><div class="box-label">Лёгкие</div><svg class="lungs"></svg><div class="zoom-hint">🔍 нажми</div></div>
      <div class="stats">
        <div class="health-big"><div class="num"></div><div class="lbl">общее<br>здоровье</div></div>
        ${ORGANS.map(o => `<div class="bar-row" data-o="${o.key}"><div class="bl"><span>${o.name}</span><span class="pv"></span></div><div class="bar"><i></i></div></div>`).join('')}
        <div class="money"></div>
      </div>
    </div>
    <div class="facts"></div>`;
  document.getElementById('panels').appendChild(panel);

  p.el = panel;
  p.updPerson = createPerson(panel.querySelector('svg.person'), p.shirt);
  p.updLungs = createLungs(panel.querySelector('svg.lungs'));
  panel.querySelectorAll('.habit').forEach(b => b.addEventListener('click', () => {
    const k = b.dataset.k;
    if (k === 'none') p.habits = [];
    else if (p.habits.includes(k)) p.habits = p.habits.filter(x => x !== k);
    else p.habits = [...p.habits, k];
    render();
  }));
  panel.querySelector('.lungs-box').addEventListener('click', openOverlay);
}

let lastFactKey = ['', ''];
function renderPanel(p, idx) {
  const days = TIMES[tIndex].d;
  const s = compute(p, days);
  p.state = s;
  const P = p.el;
  P.querySelectorAll('.habit').forEach(b => {
    const k = b.dataset.k;
    b.classList.toggle('on', k === 'none' ? p.habits.length === 0 : p.habits.includes(k));
  });
  p.updPerson(s, p.habits);
  p.updLungs(s);

  const num = P.querySelector('.health-big .num');
  num.textContent = s.health + '%';
  num.style.color = healthColor(s.health);
  for (const o of ORGANS) {
    const v = Math.round(100 - s.dmg[o.key]);
    const row = P.querySelector(`.bar-row[data-o="${o.key}"]`);
    row.querySelector('.pv').textContent = v + '%';
    const bar = row.querySelector('i');
    bar.style.width = v + '%';
    bar.style.background = healthColor(v);
  }

  const age = START_AGE + s.y;
  const phones = s.money / PHONE_PRICE;
  const lifeYears = Math.round(s.life);
  P.querySelector('.money').innerHTML =
    `Возраст: <b>${age < 17 && s.y < 1 ? START_AGE : Math.floor(age)} ${yearsWord(Math.floor(age))}</b><br>` +
    `Потрачено: <b>${fmt(s.money)} сом</b>` +
    (phones >= 1 ? `<br><span style="color:var(--muted)">это ≈ ${fmt(phones)} 📱 телефонов</span>` : '') + '<br>' +
    (p.habits.length === 0
      ? `<span class="life-lost zero">Жизнь не сокращается 👍</span>`
      : days === 0
        ? `<span class="life-lost">Пока всё в порядке…</span>`
        : lifeYears >= 1
        ? `<span class="life-lost">Минус ~${lifeYears} ${yearsWord(lifeYears)} жизни</span>`
        : `<span class="life-lost">Жизнь уже сокращается</span>`);

  // факты
  const items = [];
  if (p.habits.length === 0) {
    const list = HEALTHY_FACTS.filter(f => f.d <= days);
    list.slice(-3).forEach(f => items.push({ icon: '💪', t: f.t, good: true }));
  } else {
    // по очереди: самый свежий факт каждой привычки, потом предыдущие
    const lists = p.habits.map(k => SUBS[k].facts.filter(f => f.d <= days).reverse());
    for (let r = 0; r < 3; r++) {
      p.habits.forEach((k, i) => { if (lists[i][r]) items.push({ icon: SUBS[k].icon, t: lists[i][r].t }); });
    }
    if (days === 0) items.push({ icon: '⏳', t: 'Нажми на время внизу или ▶, чтобы увидеть, что будет дальше.' });
  }
  const key = days + '|' + p.habits.join(',');
  if (key !== lastFactKey[idx]) {
    lastFactKey[idx] = key;
    P.querySelector('.facts').innerHTML = `<h3>Что происходит · ${TIMES[tIndex].label}</h3>` +
      items.slice(0, 3).map(f => `<div class="fact ${f.good ? 'good' : 'bad'}"><span class="fi">${f.icon}</span><span>${f.t}</span></div>`).join('');
  }
}

function buildTimeline() {
  const stops = document.getElementById('stops');
  TIMES.forEach((t, i) => {
    const b = document.createElement('button');
    b.className = 'stop';
    b.innerHTML = `<span class="dot"></span><span>${t.label}</span>`;
    b.addEventListener('click', () => { stopPlay(); tIndex = i; render(); });
    stops.appendChild(b);
  });
}

function render() {
  people.forEach(renderPanel);
  document.querySelectorAll('.stop').forEach((b, i) => {
    b.classList.toggle('past', i < tIndex);
    b.classList.toggle('cur', i === tIndex);
  });
  document.getElementById('trackFill').style.width = (tIndex / (TIMES.length - 1) * 100) + '%';
  if (!document.getElementById('overlay').classList.contains('hidden')) renderOverlay();
}

/* ---------- Воспроизведение ---------- */
let timer = null;
function stopPlay() {
  clearInterval(timer); timer = null;
  const b = document.getElementById('btnPlay');
  b.textContent = '▶'; b.classList.remove('on');
}
function startPlay() {
  if (tIndex >= TIMES.length - 1) tIndex = 0;
  const b = document.getElementById('btnPlay');
  b.textContent = '❚❚'; b.classList.add('on');
  render();
  timer = setInterval(() => {
    if (tIndex >= TIMES.length - 1) { stopPlay(); return; }
    tIndex++; render();
  }, 2200);
}

/* ---------- Сравнение лёгких ---------- */
let ovUpd = null;
function buildOverlay() {
  const wrap = document.getElementById('ovLungs');
  ovUpd = people.map(p => {
    const card = document.createElement('div');
    card.className = 'ov-card';
    card.style.setProperty('--accent', p.accent);
    card.innerHTML = `<h3>${p.name}</h3><div class="ov-sub"></div><svg></svg><div class="ov-cap"></div>`;
    wrap.appendChild(card);
    const upd = createLungs(card.querySelector('svg'));
    return { card, upd };
  });
}
function renderOverlay() {
  document.getElementById('ovTime').textContent = TIMES[tIndex].label;
  people.forEach((p, i) => {
    const { card, upd } = ovUpd[i];
    const s = p.state;
    upd(s);
    card.querySelector('.ov-sub').textContent = p.habits.length
      ? p.habits.map(k => SUBS[k].icon + ' ' + SUBS[k].name).join(' + ')
      : '💪 Без вредных привычек';
    const notes = [];
    if (s.tar > 0.15) notes.push('смола оседает в лёгких');
    if (s.tar > 0.6) notes.push('разрушаются альвеолы');
    if (s.tar > 0.85) notes.push('опухоль');
    if (s.vape > 0.15) notes.push('воспаление');
    const v = Math.round(100 - s.dmg.lungs);
    const cap = card.querySelector('.ov-cap');
    cap.textContent = `Лёгкие работают на ${v}%` + (notes.length ? ' · ' + notes.join(', ') : '');
    cap.style.color = healthColor(v);
  });
}
function openOverlay() {
  document.getElementById('overlay').classList.remove('hidden');
  renderOverlay();
}

/* ---------- Масштаб под экран ---------- */
function fit() {
  const st = document.getElementById('stage');
  const k = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
  st.style.transform = `translate(${(window.innerWidth - 1920 * k) / 2}px, ${(window.innerHeight - 1080 * k) / 2}px) scale(${k})`;
}

/* ---------- Запуск ---------- */
people.forEach(buildPanel);
buildTimeline();
buildOverlay();
document.getElementById('btnPlay').addEventListener('click', () => (timer ? stopPlay() : startPlay()));
document.getElementById('btnReset').addEventListener('click', () => {
  stopPlay(); tIndex = 0;
  people[0].habits = []; people[1].habits = ['cig'];
  render();
});
document.getElementById('btnLungs').addEventListener('click', openOverlay);
document.getElementById('ovClose').addEventListener('click', () => document.getElementById('overlay').classList.add('hidden'));
document.getElementById('overlay').addEventListener('click', e => { if (e.target.id === 'overlay') e.target.classList.add('hidden'); });
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' && tIndex < TIMES.length - 1) { stopPlay(); tIndex++; render(); }
  if (e.key === 'ArrowLeft' && tIndex > 0) { stopPlay(); tIndex--; render(); }
  if (e.key === ' ') { e.preventDefault(); timer ? stopPlay() : startPlay(); }
  if (e.key === 'Escape') document.getElementById('overlay').classList.add('hidden');
});
// Ссылка вида index.html#t=9&a=cig&b=vape,alc открывает готовый пример
(function readHash() {
  const q = new URLSearchParams(location.hash.slice(1));
  if (q.has('t')) tIndex = Math.max(0, Math.min(TIMES.length - 1, +q.get('t') || 0));
  ['a', 'b'].forEach((n, i) => {
    if (q.has(n)) people[i].habits = q.get(n).split(',').filter(k => SUB_KEYS.includes(k));
  });
  if (q.has('lungs')) setTimeout(openOverlay, 0);
})();
window.addEventListener('resize', fit);
fit();
render();
