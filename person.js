'use strict';
/* Человек и его жизнь вокруг (фон). Использует el(), mix(), rnd() из app.js */

// Насколько привычка «разрушает жизнь» (деньги, работа, семья): [макс., скорость в годах]
const RUIN = { drugs: [1, 0.7], alc: [0.95, 3], cig: [0.6, 5], vape: [0.6, 4] };

function lifeState(habits, y) {
  let keep = 1;
  for (const k of habits) {
    const [m, tau] = RUIN[k];
    keep *= 1 - m * (1 - Math.exp(-y / tau));
  }
  const ruin = 1 - keep;
  const grow = 1 - Math.exp(-y / 4);
  const prosperity = habits.length ? 0 : grow; // с любой привычкой денег на яхты нет
  return { ruin, prosperity };
}

let personUid = 0;

function createPerson(svg, accent) {
  const uid = 'p' + (personUid++);
  svg.setAttribute('viewBox', '-30 0 340 500');
  svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
  const defs = el('defs', {}, svg);
  const pat = el('pattern', { id: uid + 'brick', width: 40, height: 20, patternUnits: 'userSpaceOnUse' }, defs);
  el('rect', { width: 40, height: 20, fill: '#7d5a4f' }, pat);
  el('path', { d: 'M0,0 H40 M0,10 H40 M20,0 V10 M0,10 V20 M40,10 V20', stroke: '#5b3f37', 'stroke-width': 2 }, pat);

  const S = el('g', {}, svg); // фон
  const F = (attrs) => Object.assign({ class: 'fade', opacity: 0 }, attrs);

  /* ---------- Небо, море, земля ---------- */
  const sky = el('rect', { x: -40, y: -10, width: 360, height: 520, class: 'tint' }, S);
  const sun = el('g', F({}), S);
  el('circle', { cx: 270, cy: 60, r: 26, fill: '#ffd34d' }, sun);
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4;
    el('line', { x1: 270 + Math.cos(a) * 33, y1: 60 + Math.sin(a) * 33, x2: 270 + Math.cos(a) * 44, y2: 60 + Math.sin(a) * 44, stroke: '#ffd34d', 'stroke-width': 4, 'stroke-linecap': 'round' }, sun);
  }
  const sea = el('g', F({ opacity: 1 }), S);
  el('rect', { x: -40, y: 300, width: 360, height: 100, fill: '#3aa0d8' }, sea);
  el('path', { d: 'M-30,318 q10,-5 20,0 t20,0 t20,0 M60,340 q10,-5 20,0 t20,0 M200,330 q10,-5 20,0 t20,0 t20,0', stroke: '#bfe6ff', 'stroke-width': 2, fill: 'none' }, sea);

  // яхта
  const yacht = el('g', F({}), S);
  el('path', { d: 'M-24,300 L76,300 L64,318 L-14,318 Z', fill: '#ffffff', stroke: '#9aa9b8', 'stroke-width': 2 }, yacht);
  el('rect', { x: 4, y: 288, width: 44, height: 12, rx: 3, fill: '#eef3f8', stroke: '#9aa9b8', 'stroke-width': 1.5 }, yacht);
  el('rect', { x: 10, y: 291, width: 30, height: 5, fill: '#4a6a8a' }, yacht);
  el('line', { x1: 26, y1: 288, x2: 26, y2: 222, stroke: '#7a8794', 'stroke-width': 2.5 }, yacht);
  el('path', { d: 'M28,224 L64,284 L28,284 Z', fill: '#fdfdfd', stroke: '#c9d3dd', 'stroke-width': 1.5 }, yacht);
  el('path', { d: 'M24,230 L-4,284 L24,284 Z', fill: accent, opacity: 0.85 }, yacht);

  // пальма
  const palm = el('g', F({}), S);
  el('path', { d: 'M290,400 C286,350 282,320 292,280', stroke: '#8b5a2b', 'stroke-width': 9, fill: 'none', 'stroke-linecap': 'round' }, palm);
  ['M292,280 C270,262 250,268 240,282', 'M292,280 C310,258 332,262 336,276', 'M292,280 C280,250 262,246 254,250', 'M292,280 C300,250 318,244 328,248']
    .forEach(d => el('path', { d, stroke: '#2f9a4a', 'stroke-width': 9, fill: 'none', 'stroke-linecap': 'round' }, palm));

  const ground = el('rect', { x: -40, y: 395, width: 360, height: 120, class: 'tint' }, S);

  // машина
  const car = el('g', F({}), S);
  el('path', { d: 'M186,392 L190,374 Q196,362 214,360 L240,346 Q256,340 276,346 L296,362 Q312,366 314,378 L314,392 Z', fill: '#e2312f', stroke: '#9b1d1b', 'stroke-width': 2 }, car);
  el('path', { d: 'M222,360 L244,350 Q256,346 270,350 L284,362 Z', fill: '#bfe3f7' }, car);
  el('circle', { cx: 214, cy: 394, r: 12, fill: '#24262b' }, car);
  el('circle', { cx: 214, cy: 394, r: 5, fill: '#cfd4da' }, car);
  el('circle', { cx: 292, cy: 394, r: 12, fill: '#24262b' }, car);
  el('circle', { cx: 292, cy: 394, r: 5, fill: '#cfd4da' }, car);

  // деньги
  const money = [];
  const mon = (x, y) => {
    const g = el('g', F({}), S);
    for (let i = 0; i < 4; i++) {
      el('rect', { x, y: y - i * 6, width: 40, height: 7, rx: 1, fill: i % 2 ? '#3f9b4f' : '#56b866', stroke: '#2c6e37', 'stroke-width': 1 }, g);
    }
    el('rect', { x: x + 15, y: y - 18, width: 10, height: 25, fill: '#e8d38a', opacity: 0.9 }, g);
    g.setAttribute('transform', 'translate(0,-40)');
    money.push(g);
  };
  const bag = el('g', F({}), S);
  el('path', { d: 'M-18,478 Q-24,446 -6,436 L-12,426 L12,426 L6,436 Q24,446 18,478 Z', fill: '#c9a24a', stroke: '#8a6a24', 'stroke-width': 2 }, bag);
  const bt = el('text', { x: 0, y: 466, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 900, fill: '#6b4e12' }, bag);
  bt.textContent = '$';
  money.push(bag);
  bag.setAttribute('transform', 'translate(0,-40)');
  mon(22, 474); mon(205, 480); mon(250, 470); mon(30, 450);

  /* ---------- Плохая жизнь: стена, мусор ---------- */
  const wall = el('g', F({}), S);
  el('rect', { x: -40, y: -10, width: 360, height: 420, fill: `url(#${uid}brick)` }, wall);
  el('path', { d: 'M232,40 L222,90 L240,130 L226,180', stroke: '#2e1f1b', 'stroke-width': 3, fill: 'none' }, wall);
  el('rect', { x: -40, y: 395, width: 360, height: 120, fill: '#5e5a55' }, wall);
  el('path', { d: 'M-20,420 L60,416 M120,430 L200,436 M230,418 L300,424', stroke: '#47443f', 'stroke-width': 3 }, wall);

  const debt = el('g', F({}), S);
  el('rect', { x: 210, y: 150, width: 86, height: 58, fill: '#f4efe0', stroke: '#b0a58a', 'stroke-width': 1.5, transform: 'rotate(6 253 179)' }, debt);
  const dt1 = el('text', { x: 253, y: 174, 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 900, fill: '#c0262d', transform: 'rotate(6 253 179)' }, debt);
  dt1.textContent = 'ДОЛГИ';
  const dt2 = el('text', { x: 253, y: 196, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, fill: '#333', transform: 'rotate(6 253 179)' }, debt);
  dt2.textContent = '−95 000 сом';
  const sale = el('g', F({ transform: 'translate(0,70)' }), S);
  el('rect', { x: -14, y: 170, width: 92, height: 44, fill: '#fff', stroke: '#999', 'stroke-width': 1.5, transform: 'rotate(-5 24 192)' }, sale);
  const st = el('text', { x: 32, y: 190, 'text-anchor': 'middle', 'font-size': 11.5, 'font-weight': 800, fill: '#222', transform: 'rotate(-5 24 192)' }, sale);
  st.textContent = 'ПРОДАМ МАШИНУ';
  const st2 = el('text', { x: 32, y: 206, 'text-anchor': 'middle', 'font-size': 11.5, 'font-weight': 800, fill: '#222', transform: 'rotate(-5 24 192)' }, sale);
  st2.textContent = 'СРОЧНО, ДЁШЕВО';

  const G = el('g', { transform: 'translate(0,-42)' }, S); // мусор на земле
  const label = (g, x, y, txt, size, rot, color) => {
    const t = el('text', { x, y, 'text-anchor': 'middle', 'font-size': size, 'font-weight': 900, fill: color || '#fff', transform: `rotate(${rot} ${x} ${y})` }, g);
    t.textContent = txt;
  };
  const litter = { cig: [], vape: [], alc: [], drugs: [] };
  const R = rnd(11);

  // сигареты: окурки и пачка
  for (let i = 0; i < 9; i++) {
    const g = el('g', F({}), G);
    const x = -25 + R() * 320, y = 448 + R() * 44, a = R() * 180;
    el('rect', { x, y, width: 14, height: 4, fill: '#f2eee4', transform: `rotate(${a} ${x} ${y})` }, g);
    el('rect', { x, y, width: 5, height: 4, fill: '#d38f43', transform: `rotate(${a} ${x} ${y})` }, g);
    litter.cig.push(g);
  }
  {
    const g = el('g', F({}), G);
    el('rect', { x: 196, y: 440, width: 44, height: 28, rx: 2, fill: '#fff', stroke: '#888', transform: 'rotate(-14 218 454)' }, g);
    el('rect', { x: 196, y: 440, width: 44, height: 10, fill: '#c8202b', transform: 'rotate(-14 218 454)' }, g);
    label(g, 218, 464, 'СИГАРЕТЫ', 8.5, -14, '#222');
    litter.cig.splice(1, 0, g);
  }
  // вейпы
  [[60, 470, 70], [150, 488, -40], [-10, 488, 20], [262, 486, 100]].forEach(([x, y, a], i) => {
    const g = el('g', F({}), G);
    el('rect', { x, y, width: 12, height: 32, rx: 5, fill: ['#7b5cff', '#ff5ca8', '#3e7bd6', '#ffb02e'][i], transform: `rotate(${a} ${x} ${y})` }, g);
    label(g, x + 6, y + 20, 'HQD', 7, a + 90);
    litter.vape.push(g);
  });
  // бутылки
  const bottleL = (x, y, a, color, w, txt, lab) => {
    const g = el('g', F({}), G);
    const tr = `rotate(${a} ${x} ${y})`;
    el('path', { d: `M${x},${y - 7} h${w} q8,0 10,4 h10 v6 h-10 q-2,4 -10,4 h-${w} q-4,0 -4,-7 q0,-7 4,-7 Z`, fill: color, stroke: '#2a2a2a', 'stroke-width': 1.2, opacity: 0.92, transform: tr }, g);
    el('rect', { x: x + 4, y: y - 6, width: w - 8, height: 12, fill: lab, transform: tr }, g);
    label(g, x + w / 2, y + 3.5, txt, 8, a, '#222');
    litter.alc.push(g);
  };
  bottleL(-20, 462, -8, '#cfe3e8', 44, 'ЧЕКУШКА', '#fff');
  bottleL(200, 478, 12, '#2f7a3b', 50, 'ПИВО', '#f4d36a');
  bottleL(36, 492, 4, '#dfe9ee', 56, 'ВОДКА', '#e9eef2');
  bottleL(110, 448, -20, '#6b3a16', 48, 'ПОРТВЕЙН', '#f1e0b5');
  bottleL(244, 452, 30, '#2f7a3b', 50, 'ПИВО', '#f4d36a');
  bottleL(150, 474, -4, '#cfe3e8', 44, 'ЧЕКУШКА', '#fff');
  // шприцы и таблетки
  const syringe = (x, y, a) => {
    const g = el('g', F({}), G);
    const tr = `rotate(${a} ${x} ${y})`;
    el('rect', { x, y: y - 4, width: 34, height: 8, rx: 1.5, fill: '#eef4f7', stroke: '#6d7c86', 'stroke-width': 1.2, transform: tr }, g);
    el('rect', { x: x + 4, y: y - 3, width: 16, height: 6, fill: '#c6303a', opacity: 0.7, transform: tr }, g);
    el('rect', { x: x - 10, y: y - 1.5, width: 10, height: 3, fill: '#6d7c86', transform: tr }, g);
    el('rect', { x: x - 13, y: y - 6, width: 3, height: 12, fill: '#6d7c86', transform: tr }, g);
    el('line', { x1: x + 34, y1: y, x2: x + 50, y2: y, stroke: '#9aa4ab', 'stroke-width': 1.5, transform: tr }, g);
    litter.drugs.push(g);
  };
  syringe(10, 450, 15); syringe(206, 462, -25); syringe(90, 490, 5); syringe(250, 494, -10);
  for (let i = 0; i < 3; i++) {
    const g = el('g', F({}), G);
    for (let j = 0; j < 4; j++) el('circle', { cx: -10 + i * 110 + R() * 40, cy: 446 + R() * 46, r: 3.5, fill: ['#fff', '#e2484f', '#3e8ed0'][j % 3], stroke: '#777', 'stroke-width': 0.8 }, g);
    litter.drugs.push(g);
  }
  // разбитый телефон
  const brokenPhone = el('g', F({}), G);
  el('rect', { x: 150, y: 452, width: 22, height: 38, rx: 4, fill: '#222', transform: 'rotate(70 161 471)' }, brokenPhone);
  el('path', { d: 'M154,464 L162,470 L158,478 L166,484', stroke: '#ddd', 'stroke-width': 1.2, fill: 'none' }, brokenPhone);

  /* ---------- Человек ---------- */
  const P = el('g', {}, svg);
  const hairBack = el('path', { d: 'M84,92 C70,150 70,200 82,228 L198,228 C210,200 210,150 196,92 Z', class: 'tint fade' }, P);

  // ноги: костюм
  const suitLegs = el('g', { class: 'fade' }, P);
  el('rect', { x: 104, y: 330, width: 32, height: 140, rx: 10, fill: '#27304a' }, suitLegs);
  el('rect', { x: 144, y: 330, width: 32, height: 140, rx: 10, fill: '#27304a' }, suitLegs);
  el('ellipse', { cx: 118, cy: 474, rx: 24, ry: 9, fill: '#111' }, suitLegs);
  el('ellipse', { cx: 162, cy: 474, rx: 24, ry: 9, fill: '#111' }, suitLegs);
  el('ellipse', { cx: 112, cy: 471, rx: 8, ry: 2.5, fill: '#fff', opacity: 0.35 }, suitLegs);
  el('ellipse', { cx: 156, cy: 471, rx: 8, ry: 2.5, fill: '#fff', opacity: 0.35 }, suitLegs);
  // ноги: женский костюм (юбка)
  const skirtLegs = el('g', { class: 'fade' }, P);
  const legSkin1 = el('rect', { x: 112, y: 380, width: 20, height: 92, rx: 9, class: 'skin' }, skirtLegs);
  const legSkin2 = el('rect', { x: 148, y: 380, width: 20, height: 92, rx: 9, class: 'skin' }, skirtLegs);
  const skirt = el('path', { fill: '#27304a' }, skirtLegs);
  el('path', { d: 'M106,476 L132,476 L132,468 Q118,464 110,468 Z', fill: '#111' }, skirtLegs);
  el('path', { d: 'M148,476 L174,476 L170,468 Q162,464 148,468 Z', fill: '#111' }, skirtLegs);
  // ноги: драные треники
  const ragLegs = el('g', { class: 'fade', opacity: 0 }, P);
  el('rect', { x: 102, y: 330, width: 34, height: 142, rx: 13, fill: '#4f5566' }, ragLegs);
  el('rect', { x: 144, y: 330, width: 34, height: 142, rx: 13, fill: '#4f5566' }, ragLegs);
  el('line', { x1: 104, y1: 340, x2: 104, y2: 466, stroke: '#e8e8e8', 'stroke-width': 3 }, ragLegs);
  el('line', { x1: 176, y1: 340, x2: 176, y2: 466, stroke: '#e8e8e8', 'stroke-width': 3 }, ragLegs);
  const knee1 = el('ellipse', { cx: 120, cy: 402, rx: 9, ry: 6, class: 'skin' }, ragLegs);
  const knee2 = el('ellipse', { cx: 162, cy: 420, rx: 7, ry: 5, class: 'skin' }, ragLegs);
  el('ellipse', { cx: 155, cy: 365, rx: 8, ry: 6, fill: '#6b5a3a', opacity: 0.6 }, ragLegs);
  el('path', { d: 'M90,482 L98,466 L138,466 L138,484 Z', fill: '#8b8b86' }, ragLegs);
  el('path', { d: 'M142,484 L142,466 L182,466 L190,482 Z', fill: '#8b8b86' }, ragLegs);
  el('path', { d: 'M90,482 L138,484 M142,484 L190,482', stroke: '#5a5a55', 'stroke-width': 4 }, ragLegs);

  const torsoParts = []; // [rect, group]
  // руки
  const armLs = el('rect', { y: 186, width: 24, height: 128, rx: 12, fill: '#27304a', class: 'fade' }, P);
  const armRs = el('rect', { y: 186, width: 24, height: 128, rx: 12, fill: '#27304a', class: 'fade' }, P);
  const armLr = el('rect', { y: 186, width: 25, height: 122, rx: 12, fill: '#8a8f86', class: 'fade', opacity: 0 }, P);
  const armRr = el('rect', { y: 186, width: 25, height: 122, rx: 12, fill: '#8a8f86', class: 'fade', opacity: 0 }, P);
  const cuffL = el('rect', { y: 304, width: 24, height: 7, fill: '#fff', class: 'fade' }, P);
  const cuffR = el('rect', { y: 304, width: 24, height: 7, fill: '#fff', class: 'fade' }, P);
  const watch = el('rect', { y: 296, width: 24, height: 9, rx: 2, fill: '#e3b52f', stroke: '#9a7412', 'stroke-width': 1.5, class: 'fade', opacity: 0 }, P);
  const handL = el('circle', { cy: 320, r: 14, class: 'skin' }, P);
  const handR = el('circle', { cy: 320, r: 14, class: 'skin' }, P);
  const dirtL = el('circle', { cy: 324, r: 9, fill: '#5b4630', class: 'fade', opacity: 0 }, P);
  const dirtR = el('circle', { cy: 324, r: 9, fill: '#5b4630', class: 'fade', opacity: 0 }, P);

  // торс: пиджак
  const jacket = el('g', { class: 'fade' }, P);
  const jacketRect = el('rect', { y: 172, height: 166, rx: 28, fill: '#27304a' }, jacket);
  el('path', { d: 'M122,174 L158,174 L140,236 Z', fill: '#ffffff' }, jacket);
  const tie = el('path', { d: 'M136,178 L144,178 L147,226 L140,238 L133,226 Z', fill: accent }, jacket);
  const blouse = el('path', { d: 'M126,174 L154,174 L140,222 Z', fill: accent }, jacket);
  el('path', { d: 'M116,176 L140,244 L164,176', stroke: '#1b2236', 'stroke-width': 3, fill: 'none' }, jacket);
  el('circle', { cx: 140, cy: 262, r: 3.5, fill: '#c9cdd6' }, jacket);
  el('circle', { cx: 140, cy: 290, r: 3.5, fill: '#c9cdd6' }, jacket);
  const pocket = el('path', { d: 'M150,206 L164,206 L162,200 L156,204 Z', fill: '#fff' }, jacket);
  // торс: грязная растянутая футболка
  const rag = el('g', { class: 'fade', opacity: 0 }, P);
  const ragRect = el('rect', { y: 172, height: 176, rx: 24, fill: '#8a8f86' }, rag);
  el('path', { d: 'M122,174 Q140,204 158,174', fill: '#6f746b' }, rag);
  el('ellipse', { cx: 126, cy: 252, rx: 12, ry: 9, fill: '#6b5a3a', opacity: 0.55 }, rag);
  el('ellipse', { cx: 154, cy: 306, rx: 14, ry: 10, fill: '#7a4a2a', opacity: 0.5 }, rag);
  el('ellipse', { cx: 150, cy: 236, rx: 6, ry: 5, fill: '#5b4a3a', opacity: 0.6 }, rag);
  const hole = el('ellipse', { cx: 132, cy: 324, rx: 8, ry: 6, class: 'skin' }, rag);
  el('path', { d: 'M108,346 l6,-8 l6,8 l6,-8 l6,8 M150,346 l6,-8 l6,8 l6,-8', stroke: '#6f746b', 'stroke-width': 2, fill: 'none' }, rag);

  const belly = el('ellipse', { cx: 140, cy: 300, rx: 0, ry: 0, fill: '#8a8f86' }, P);
  const neck = el('rect', { x: 126, y: 138, width: 28, height: 40, rx: 8, class: 'skin' }, P);

  // голова
  const earL = el('circle', { cx: 86, cy: 98, r: 11, class: 'skin' }, P);
  const earR = el('circle', { cx: 194, cy: 98, r: 11, class: 'skin' }, P);
  const head = el('ellipse', { cx: 140, cy: 95, rx: 55, ry: 58, class: 'skin' }, P);
  const faceDirt = el('g', { class: 'fade', opacity: 0 }, P);
  el('ellipse', { cx: 104, cy: 120, rx: 9, ry: 5, fill: '#6b5a40', opacity: 0.45 }, faceDirt);
  el('ellipse', { cx: 172, cy: 70, rx: 7, ry: 4, fill: '#6b5a40', opacity: 0.4 }, faceDirt);
  const cheeks = el('g', { class: 'fade', opacity: 0 }, P);
  el('ellipse', { cx: 110, cy: 116, rx: 13, ry: 8, fill: '#e0565f' }, cheeks);
  el('ellipse', { cx: 170, cy: 116, rx: 13, ry: 8, fill: '#e0565f' }, cheeks);
  const blush = el('g', { class: 'fade', opacity: 0 }, P);
  el('ellipse', { cx: 108, cy: 114, rx: 10, ry: 6, fill: '#f08a8a', opacity: 0.5 }, blush);
  el('ellipse', { cx: 172, cy: 114, rx: 10, ry: 6, fill: '#f08a8a', opacity: 0.5 }, blush);

  // волосы: аккуратная стрижка / чёлка / лохматые
  const hairNeat = el('path', { d: 'M84,96 C76,12 204,12 196,96 C192,70 176,56 150,58 Q160,64 150,66 C124,58 96,66 84,96 Z', class: 'tint fade' }, P);
  const hairFem = el('path', { d: 'M82,104 C72,10 208,10 198,104 C192,74 178,60 156,58 C148,72 118,78 96,76 C88,84 84,94 82,104 Z', class: 'tint fade' }, P);
  const hairMessy = el('path', { d: 'M82,100 L76,72 L90,76 L88,46 L104,58 L112,32 L124,52 L138,28 L148,50 L164,30 L168,54 L186,42 L184,68 L202,66 L196,100 C190,74 170,60 140,62 C110,60 90,74 82,100 Z', class: 'tint fade', opacity: 0 }, P);
  const bald = el('ellipse', { cx: 140, cy: 56, rx: 0, ry: 0, class: 'skin' }, P);

  const wrinkles = el('g', { fill: 'none', stroke: '#8a6650', 'stroke-width': 2, 'stroke-linecap': 'round', class: 'fade', opacity: 0 }, P);
  ['M118,68 Q140,62 162,68', 'M122,75 Q140,71 158,75', 'M98,90 L92,86', 'M98,96 L91,96', 'M182,90 L188,86', 'M182,96 L189,96',
    'M118,112 Q114,124 120,132', 'M162,112 Q166,124 160,132'].forEach(d => el('path', { d }, wrinkles));
  const circles = el('g', { class: 'fade', opacity: 0 }, P);
  el('ellipse', { cx: 120, cy: 104, rx: 13, ry: 6, fill: '#6b4a5a' }, circles);
  el('ellipse', { cx: 160, cy: 104, rx: 13, ry: 6, fill: '#6b4a5a' }, circles);

  const eyeW1 = el('ellipse', { cx: 120, cy: 92, rx: 10, ry: 7.5, class: 'tint' }, P);
  const eyeW2 = el('ellipse', { cx: 160, cy: 92, rx: 10, ry: 7.5, class: 'tint' }, P);
  el('circle', { cx: 121, cy: 92, r: 4.8, fill: '#3b2a20' }, P);
  el('circle', { cx: 161, cy: 92, r: 4.8, fill: '#3b2a20' }, P);
  const lashes = el('path', { d: 'M110,87 L106,83 M114,85 L112,80 M170,87 L174,83 M166,85 L168,80 M110,87 Q120,82 130,87 M150,87 Q160,82 170,87', stroke: '#2a1a12', 'stroke-width': 2.2, fill: 'none', 'stroke-linecap': 'round', class: 'fade' }, P);
  el('path', { d: 'M108,78 Q120,72 132,78', fill: 'none', stroke: '#3b2a20', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, P);
  el('path', { d: 'M148,78 Q160,72 172,78', fill: 'none', stroke: '#3b2a20', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, P);
  el('path', { d: 'M140,96 Q134,110 140,112', fill: 'none', stroke: '#a8775c', 'stroke-width': 2.5, 'stroke-linecap': 'round' }, P);
  const nose = el('circle', { cx: 140, cy: 109, r: 6, fill: '#d6454f', class: 'fade', opacity: 0 }, P);

  // борода: ухоженная / страшная
  const beardNeat = el('path', { d: 'M88,100 Q90,148 140,156 Q190,148 192,100 Q186,124 172,132 Q156,120 140,122 Q124,120 108,132 Q94,124 88,100 Z', class: 'tint fade' }, P);
  const beardMessy = el('g', { class: 'fade', opacity: 0 }, P);
  const beardMessyPath = el('path', { d: 'M86,96 Q84,150 96,176 L102,166 L106,190 L116,174 L122,200 L132,180 L140,206 L148,182 L158,200 L164,176 L174,190 L178,166 L184,176 Q196,150 194,96 Q186,124 172,132 Q156,120 140,122 Q124,120 108,132 Q94,124 86,96 Z', class: 'tint' }, beardMessy);
  el('path', { d: 'M100,150 l-6,10 M118,168 l-4,12 M160,170 l4,12 M180,148 l6,10 M140,186 l0,12', stroke: '#6a6258', 'stroke-width': 1.5 }, beardMessy);
  el('ellipse', { cx: 150, cy: 160, rx: 5, ry: 3, fill: '#a88d4a', opacity: 0.7 }, beardMessy);

  // рот с выпавшими зубами
  const mclip = el('clipPath', { id: uid + 'mouth' }, defs);
  const mclipPath = el('path', {}, mclip);
  const mouth = el('path', { 'stroke-width': 2.5, 'stroke-linejoin': 'round', class: 'tint' }, P);
  const gapsG = el('g', { 'clip-path': `url(#${uid}mouth)` }, P);
  const gaps = [[126, 0.4], [150, 0.55], [138, 0.7], [158, 0.85], [119, 0.92]].map(([x, th]) => ({
    th, e: el('rect', { x, y: 110, width: 6, height: 40, fill: '#2a1414', class: 'fade', opacity: 0 }, gapsG),
  }));
  const mouthLine = el('path', { fill: 'none', 'stroke-width': 2.5, 'stroke-linejoin': 'round', class: 'tint' }, P);

  const sores = el('g', { class: 'fade', opacity: 0 }, P);
  [[104, 72], [176, 120], [168, 70], [100, 112], [182, 86]].forEach(([x, y]) =>
    el('circle', { cx: x, cy: y, r: 4, fill: '#a3473b', stroke: '#e07a62', 'stroke-width': 1.5 }, sores));

  /* ---------- Трахеостома: дырка в горле после удаления гортани ---------- */
  const stoma = el('g', { class: 'fade', opacity: 0 }, P);
  // белая трубка с пластинкой и завязками вокруг шеи
  el('path', { d: 'M116,164 Q128,160 140,166 Q152,160 164,164', stroke: '#f4f4f4', 'stroke-width': 3, fill: 'none' }, stoma);
  el('rect', { x: 122, y: 162, width: 36, height: 12, rx: 6, fill: '#ffffff', stroke: '#9aa3ad', 'stroke-width': 1.5 }, stoma);
  el('circle', { cx: 140, cy: 168, r: 8, fill: '#ffffff', stroke: '#9aa3ad', 'stroke-width': 1.5 }, stoma);
  el('circle', { cx: 140, cy: 168, r: 3.5, fill: '#cfd6dc', stroke: '#9aa3ad', 'stroke-width': 1 }, stoma);

  /* ---------- Предметы в руках ---------- */
  const itemR = el('g', {}, P);
  const itemL = el('g', {}, P);
  const cig = el('g', {}, itemR);
  el('rect', { x: 0, y: -4, width: 34, height: 7, rx: 2, fill: '#f5f1e8', stroke: '#bbb', 'stroke-width': 1 }, cig);
  el('rect', { x: 0, y: -4, width: 10, height: 7, rx: 2, fill: '#d79a4a' }, cig);
  el('rect', { x: 32, y: -4, width: 4, height: 7, rx: 1, fill: '#f05a24' }, cig);
  const vape = el('g', {}, itemR);
  el('rect', { x: 2, y: -26, width: 15, height: 40, rx: 6, fill: '#7b5cff' }, vape);
  el('rect', { x: 5, y: -34, width: 9, height: 10, rx: 3, fill: '#2b2b33' }, vape);
  el('rect', { x: 4, y: -12, width: 11, height: 4, fill: '#c6b8ff' }, vape);
  const phone = el('g', {}, itemR);
  const phoneBody = el('rect', { x: 0, y: -34, width: 22, height: 40, rx: 5, fill: '#1c1c22', 'stroke-width': 2 }, phone);
  el('rect', { x: 3, y: -30, width: 16, height: 31, rx: 2, fill: '#5fb8ff' }, phone);
  el('path', { d: 'M5,-12 L9,-20 L13,-15 L17,-24 L17,-4 L5,-4 Z', fill: '#ffe08a', opacity: 0.85 }, phone);
  const smoke = el('g', { class: 'smoke' }, itemR);
  for (let i = 0; i < 3; i++) el('circle', { cx: 0, cy: 0, r: 7, fill: '#bdbdbd' }, smoke);

  const bottle = el('g', {}, itemL);
  el('path', { d: 'M-8,-6 L-8,-26 L-4,-32 L-4,-42 L4,-42 L4,-32 L8,-26 L8,-6 Q8,14 0,14 Q-8,14 -8,-6 Z', fill: '#cfe3e8', stroke: '#4b5a60', 'stroke-width': 2 }, bottle);
  el('rect', { x: -7, y: -22, width: 14, height: 12, fill: '#fff' }, bottle);
  const pills = el('g', {}, itemL);
  el('rect', { x: -16, y: -8, width: 18, height: 9, rx: 4.5, fill: '#e2484f' }, pills);
  el('rect', { x: -7, y: -8, width: 9, height: 9, fill: '#f6f6f6' }, pills);
  el('rect', { x: 0, y: 2, width: 18, height: 9, rx: 4.5, fill: '#3e8ed0' }, pills);
  el('rect', { x: 9, y: 2, width: 9, height: 9, fill: '#f6f6f6' }, pills);

  /* ---------- «Кхе-кхе» ---------- */
  const coughWrap = el('g', { class: 'fade', opacity: 0 }, svg);
  const cough = el('g', { class: 'cough' }, coughWrap);
  el('rect', { x: 186, y: 150, width: 96, height: 36, rx: 18, fill: '#fff', stroke: '#1f2430', 'stroke-width': 2.5 }, cough);
  const ct = el('text', { x: 234, y: 174, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 800, fill: '#1f2430' }, cough);
  ct.textContent = 'кхе-кхе!';

  /* ---------- Голос робота ---------- */
  const robotWrap = el('g', { class: 'fade', opacity: 0 }, svg);
  const robot = el('g', {}, robotWrap);
  el('rect', { x: 184, y: 136, width: 124, height: 50, rx: 10, fill: '#e9f1f7', stroke: '#1f2430', 'stroke-width': 2.5 }, robot);
  [['БЗЗ… ГО-ВО-РЮ', 156], ['КАК РО-БОТ', 176]].forEach(([t, y]) => {
    const e = el('text', { x: 246, y, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 800, 'font-family': 'Courier New, monospace', fill: '#1f2430' }, robot);
    e.textContent = t;
  });
  el('path', { d: 'M184,168 L172,170 L178,162', fill: 'none', stroke: '#1f2430', 'stroke-width': 2 }, robot);

  /* ---------- Горло крупно ---------- */
  const T = el('g', { transform: 'translate(14,168)', class: 'fade', opacity: 0 }, svg);
  el('circle', { cx: 0, cy: 0, r: 38, fill: '#fff', stroke: '#c0262d', 'stroke-width': 3 }, T);
  const tclip = el('clipPath', { id: uid + 'throat' }, defs);
  el('circle', { cx: 0, cy: 0, r: 36 }, tclip);
  const TI = el('g', { 'clip-path': `url(#${uid}throat)` }, T);
  const throatSkin = el('rect', { x: -40, y: -40, width: 80, height: 80, class: 'skin' }, TI);
  el('path', { d: 'M-40,-6 Q-20,-12 0,0 Q20,-12 40,-6', stroke: '#f4f4f4', 'stroke-width': 4, fill: 'none' }, TI);
  el('ellipse', { cx: 0, cy: 4, rx: 22, ry: 15, fill: '#d97a7a' }, TI);
  el('rect', { x: -28, y: -5, width: 56, height: 18, rx: 9, fill: '#ffffff', stroke: '#8a939c', 'stroke-width': 2 }, TI);
  el('circle', { cx: -22, cy: 4, r: 2.5, fill: '#cfd6dc' }, TI);
  el('circle', { cx: 22, cy: 4, r: 2.5, fill: '#cfd6dc' }, TI);
  el('circle', { cx: 0, cy: 4, r: 13, fill: '#ffffff', stroke: '#8a939c', 'stroke-width': 2 }, TI);
  el('circle', { cx: 0, cy: 4, r: 6, fill: '#2a0c0c', stroke: '#cfd6dc', 'stroke-width': 2 }, TI);
  const tl = el('text', { x: 12, y: 54, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 800, fill: '#c0262d', stroke: '#fff', 'stroke-width': 4, 'paint-order': 'stroke' }, T);
  tl.textContent = 'дырка в горле';

  /* ---------- Ногти крупно ---------- */
  const N = el('g', { transform: 'translate(14,74)' }, svg);
  el('circle', { cx: 0, cy: 0, r: 38, fill: '#fff', stroke: '#1f2430', 'stroke-width': 3 }, N);
  const nclip = el('clipPath', { id: uid + 'nails' }, defs);
  el('circle', { cx: 0, cy: 0, r: 36 }, nclip);
  const NI = el('g', { 'clip-path': `url(#${uid}nails)` }, N);
  const fingers = [];
  const fingerG = el('g', {}, NI);
  const goodNails = el('g', { class: 'fade' }, NI);
  const badNails = el('g', { class: 'fade', opacity: 0 }, NI);
  [[-27, -10], [-11, -18], [5, -16], [21, -8]].forEach(([x, y]) => {
    fingers.push(el('rect', { x, y, width: 14, height: 60, rx: 7, class: 'skin' }, fingerG));
    el('rect', { x: x + 2, y: y + 2, width: 10, height: 14, rx: 5, fill: '#f6c6c6' }, goodNails);
    el('rect', { x: x + 2, y: y + 1, width: 10, height: 4, rx: 2, fill: '#ffffff' }, goodNails);
    el('rect', { x: x + 4, y: y + 6, width: 2, height: 6, rx: 1, fill: '#fff', opacity: 0.8 }, goodNails);
    el('path', { d: `M${x + 3},${y + 10} l2,-3 l2,2 l2,-3 l2,3 l1,-2 v9 h-9 Z`, fill: '#cfb77a' }, badNails);
    el('path', { d: `M${x + 3},${y + 9} l2,-3 l2,2 l2,-3 l2,3 l1,-2`, stroke: '#3a2a1a', 'stroke-width': 1.8, fill: 'none' }, badNails);
    el('circle', { cx: x + 12, cy: y + 18, r: 2, fill: '#d6454f' }, badNails);
    el('ellipse', { cx: x + 7, cy: y + 34, rx: 4, ry: 3, fill: '#5b4630', opacity: 0.5 }, badNails);
  });
  const nl = el('text', { x: 0, y: 54, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 800, fill: '#1f2430', stroke: '#fff', 'stroke-width': 4, 'paint-order': 'stroke' }, N);
  nl.textContent = 'ногти';

  const skinParts = [throatSkin, handL, handR, neck, earL, earR, head, bald, knee1, knee2, hole, legSkin1, legSkin2, ...fingers];
  const show = (e, v) => e.setAttribute('opacity', (+v).toFixed(2));

  return function update(s, habits, sex) {
    const L = lifeState(habits, s.y);
    const ruin = L.ruin, pros = L.prosperity;
    const male = sex === 'm';
    const sk = s.dmg.skin / 100;
    const ragged = ruin > 0.45 ? 1 : 0;

    /* фон */
    let skyC = mix('#d6e8f5', '#7cc8ff', pros * 1.5);
    sky.style.fill = mix(skyC, '#77757a', ruin);
    ground.style.fill = mix('#ead8a8', '#8a8578', ruin);
    show(sun, Math.min(1, pros * 3));
    show(sea, ruin > 0.45 ? 0 : 1);
    show(yacht, pros > 0.55 ? 1 : 0);
    show(palm, pros > 0.3 ? 1 : 0);
    show(car, pros > 0.42 ? 1 : 0);
    money.forEach((m, i) => show(m, pros > 0.2 + i * 0.1 ? 1 : 0));
    show(wall, ruin > 0.45 ? 1 : 0);
    show(debt, ruin > 0.5 ? 1 : 0);
    show(sale, ruin > 0.62 ? 1 : 0);
    show(brokenPhone, ruin > 0.45 ? 1 : 0);
    const lv = { cig: s.tar, vape: s.vape, alc: s.alc, drugs: s.drugs };
    for (const k in litter) {
      const n = habits.includes(k) ? Math.ceil(Math.min(1, lv[k] * 1.5) * litter[k].length) : 0;
      litter[k].forEach((g, i) => show(g, i < n ? 1 : 0));
    }

    /* кожа */
    let skin = mix('#f2c29b', '#cdb59c', sk * 1.3);
    skin = mix(skin, '#b9b0a2', s.drugs * 0.6);
    skinParts.forEach(p => { p.style.fill = skin; });
    handR.style.fill = habits.includes('cig') ? mix(skin, '#d9b24a', s.tar * 0.8) : skin;
    head.setAttribute('rx', (55 + s.alc * 6 - s.drugs * 7).toFixed(1));
    show(faceDirt, ruin > 0.5 ? 1 : 0);
    show(dirtL, ruin > 0.5 ? 0.5 : 0); show(dirtR, ruin > 0.5 ? 0.5 : 0);

    /* волосы */
    const hairLoss = Math.min(1, s.drugs * 0.9 + s.alc * 0.45 + s.tar * 0.3 + s.y / 200);
    const hairC = mix(mix('#4a2e1a', '#8d8a86', Math.min(1, s.y / 120 + sk * 0.35 + s.drugs * 0.35)), '#5d5a4a', ruin * 0.4);
    [hairNeat, hairFem, hairMessy, hairBack, beardNeat, beardMessyPath].forEach(e => { e.style.fill = hairC; });
    show(hairNeat, male && !ragged ? 1 : 0);
    show(hairFem, !male && !ragged ? 1 : 0);
    show(hairMessy, ragged ? 1 - hairLoss * 0.5 : 0);
    show(hairBack, male ? 0 : 1 - hairLoss * 0.6);
    hairBack.setAttribute('d', ragged
      ? 'M84,92 C74,140 70,170 80,196 L90,180 L96,200 L106,186 L176,186 L184,200 L190,180 L200,196 C210,170 206,140 196,92 Z'
      : 'M84,92 C70,150 70,200 82,228 L198,228 C210,200 210,150 196,92 Z');
    const b = Math.max(0, hairLoss - 0.15);
    bald.setAttribute('rx', (b * 50).toFixed(1));
    bald.setAttribute('ry', (b * 30).toFixed(1));
    bald.setAttribute('cy', (58 + b * 4).toFixed(1));

    /* борода */
    show(beardNeat, male && !ragged ? 1 : 0);
    show(beardMessy, male && ragged ? 1 : 0);

    /* лицо */
    show(wrinkles, Math.min(1, sk * 1.1 + s.y / 60));
    show(circles, Math.min(0.9, sk * 0.6 + s.drugs * 0.6 + s.alc * 0.4 + s.dmg.brain / 250));
    show(cheeks, s.alc * 0.55);
    show(nose, s.alc * 0.6);
    show(sores, Math.max(0, s.drugs * 1.2 - 0.2));
    show(lashes, male ? 0 : 1);
    show(blush, !male && !ragged ? 1 : 0);
    const eyeC = mix('#ffffff', '#f2a3a3', Math.max(s.alc * 0.7, s.drugs * 0.9, s.vape * 0.25));
    eyeW1.style.fill = eyeC; eyeW2.style.fill = eyeC;

    const m = (s.health - 55) / 45;
    const yy = 126;
    const d = `M118,${yy} Q140,${yy + 16 * m} 162,${yy} Q140,${yy + 5 * m} 118,${yy} Z`;
    mouth.setAttribute('d', d); mclipPath.setAttribute('d', d); mouthLine.setAttribute('d', d);
    mouth.style.fill = mix('#ffffff', '#b98d3c', s.dmg.teeth / 100 * 1.1);
    const lip = !male && !ragged ? '#c0394b' : '#6b2a2a';
    mouth.style.stroke = lip; mouthLine.style.stroke = lip;
    const td = s.dmg.teeth / 100;
    gaps.forEach(g => show(g.e, td > g.th ? 1 : 0));

    /* фигура и одежда */
    const w = 112 - s.drugs * 30 + s.alc * 8;
    const x0 = 140 - w / 2;
    [jacketRect, ragRect].forEach(r => { r.setAttribute('x', x0); r.setAttribute('width', w); });
    show(jacket, ragged ? 0 : 1);
    show(rag, ragged);
    tie.style.display = male ? '' : 'none';
    blouse.style.display = male ? 'none' : '';
    pocket.style.display = male ? '' : 'none';
    show(suitLegs, !ragged && male ? 1 : 0);
    show(skirtLegs, !ragged && !male ? 1 : 0);
    show(ragLegs, ragged);
    skirt.setAttribute('d', `M${x0 + 6},330 L${x0 + w - 6},330 L${x0 + w + 6},396 L${x0 - 6},396 Z`);
    belly.setAttribute('rx', s.alc * 46); belly.setAttribute('ry', s.alc * 36);
    belly.setAttribute('fill', ragged ? '#8a8f86' : '#27304a');

    const lx = x0 - 22, rx = x0 + w - 2;
    [armLs, armLr, cuffL, watch].forEach(e => e.setAttribute('x', lx));
    [armRs, armRr, cuffR].forEach(e => e.setAttribute('x', rx));
    show(armLs, !ragged); show(armRs, !ragged); show(cuffL, !ragged); show(cuffR, !ragged);
    show(armLr, ragged); show(armRr, ragged);
    show(watch, pros > 0.5 && !ragged ? 1 : 0);
    [handL, dirtL].forEach(e => e.setAttribute('cx', lx + 12));
    [handR, dirtR].forEach(e => e.setAttribute('cx', rx + 12));
    itemR.setAttribute('transform', `translate(${rx + 14},318)`);
    itemL.setAttribute('transform', `translate(${lx + 12},318)`);

    /* ногти */
    const bitten = ruin > 0.35 || s.drugs > 0.3 || s.alc > 0.5;
    show(goodNails, bitten ? 0 : 1);
    show(badNails, bitten ? 1 : 0);

    /* предметы */
    const hasCig = habits.includes('cig'), hasVape = habits.includes('vape');
    cig.style.display = hasCig ? '' : 'none';
    vape.style.display = hasVape && !hasCig ? '' : 'none';
    phone.style.display = !hasCig && !hasVape && !ragged ? '' : 'none';
    phoneBody.setAttribute('stroke', pros > 0.5 ? '#e3b52f' : '#55555f');
    smoke.style.display = hasCig || hasVape ? '' : 'none';
    smoke.setAttribute('transform', hasCig ? 'translate(36,-2)' : 'translate(9,-36)');
    smoke.querySelectorAll('circle').forEach(c => c.setAttribute('fill', hasCig ? '#9a9a9a' : '#e4e4ee'));
    const hasAlc = habits.includes('alc');
    bottle.style.display = hasAlc ? '' : 'none';
    pills.style.display = habits.includes('drugs') && !hasAlc ? '' : 'none';

    // рак гортани у курильщиков и вейперов: гортань удалили, говорит через аппарат
    const hasStoma = ((hasCig || hasVape) && s.y >= 19.9) || (hasCig && hasAlc && s.y >= 9.9);
    show(stoma, hasStoma ? 1 : 0);
    show(T, hasStoma ? 1 : 0);
    show(robotWrap, hasStoma ? 1 : 0);
    show(coughWrap, !hasStoma && s.dmg.lungs > 30 ? 1 : 0);
    L.stoma = hasStoma;
    return L;
  };
}

function lifeCaption(habits, y, L) {
  if (y === 0) return '✨ Молодой, красивый, вся жизнь впереди';
  if (!habits.length) {
    if (L.prosperity > 0.55) return '🛥 Яхта, машина, деньги — жизнь удалась';
    if (L.prosperity > 0.3) return '💼 Хорошая работа, копит на мечту';
    return '📚 Учится, занимается спортом, полон сил';
  }
  if (L.stoma) return '🤖 Рак гортани: говорит только через аппарат';
  const what = habits.includes('drugs') ? 'на дозу' : habits.includes('alc') ? 'на выпивку'
    : habits.includes('vape') && !habits.includes('cig') ? 'на вейпы' : 'на сигареты';
  if (L.ruin > 0.7) return habits.includes('drugs')
    ? '🚫 Всё ушло на дозу: долги, ни работы, ни семьи'
    : habits.includes('alc') ? '🚫 Всё пропито: ни денег, ни машины, ни работы'
    : `🚫 Все деньги ушли ${what}, одни долги`;
  if (L.ruin > 0.45) return `📉 Денег нет: всё уходит ${what}, начались долги`;
  return `💸 Деньги уходят ${what}`;
}
