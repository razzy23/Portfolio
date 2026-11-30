/* ReidXtreme case study — interactions (uses js/kit.js) */
(() => {
'use strict';
const { $, $$, toast, burst, reduce } = Kit;
const A = '../assets/work/reidxtreme/';
const reach = $('#reach');
Kit.init({ colors: ['#6FE3BC', '#2EDB6E', '#1F5A43', '#CDEFDF', '#0B0E0C'], onProgress: p => reach.style.setProperty('--p', p.toFixed(3)) });
const open = Kit.lightbox();

/* hero: tap the egg three times to hatch it */
const nest = $('#nest'), egg = $('#egg'); let taps = 0;
nest.addEventListener('click', e => {
  if (nest.classList.contains('hatched')) { nest.classList.remove('hatched'); taps = 0; nest.dataset.t = 0; $('#taps').textContent = '0/3'; nest.dataset.tip = 'tap the egg'; return; }
  taps++; nest.dataset.t = taps; $('#taps').textContent = `${taps}/3`;
  egg.classList.remove('shake'); void egg.offsetWidth; egg.classList.add('shake');
  if (taps >= 3) { nest.classList.add('hatched'); nest.dataset.tip = 'tap to start over'; burst(e.clientX, e.clientY, 60); toast('It hatched!'); }
});

/* launch: before / after slider */
const hatchery = $('#hatchery'), range = $('#hatchRange');
const setX = () => hatchery.style.setProperty('--x', range.value + '%');
range.addEventListener('input', setX); setX();

/* countdown: a recreated timer that loops down from 3 days */
const pad = n => String(n).padStart(2, '0');
let left = 3 * 86400 + 12 * 3600 + 45 * 60 + 9;
const tick = () => { const d = Math.floor(left / 86400), h = Math.floor(left % 86400 / 3600), m = Math.floor(left % 3600 / 60), s = left % 60;
  $('#tD').textContent = pad(d); $('#tH').textContent = pad(h); $('#tM').textContent = pad(m); $('#tS').textContent = pad(s); left = left > 0 ? left - 1 : 3 * 86400; };
tick(); if (!reduce) setInterval(tick, 1000);

/* badges: tilt on hover, tap to add to the hoard */
const PODIUM = [['dragonslayer', 'The Dragonslayer', '1st place'], ['duelist', 'The Duelist', '2nd place'], ['brawler', 'The Brawler', '3rd place']];
const MILES = [['startersgambit', "Starter's Gambit", 'Solve your first problem'], ['answerseeker', 'Answer Seeker', 'Solve 10 problems'], ['pointhunter', 'Point Hunter', 'Score over 1.5k points']];
const card = ([f, n, p], i) => `<button class="badge reveal" style="--d:${i * .07}s" data-f="${f}" data-n="${n}" data-tip="add to hoard"><img class="disc" src="${A + f}.webp" alt="${n} badge" width="900" height="900" loading="lazy"><span class="nm">${n}</span><span class="pl">${p}</span></button>`;
$('#podium').innerHTML = PODIUM.map(card).join(''); $('#miles').innerHTML = MILES.map(card).join('');
$$('.badges .reveal').forEach(n => Kit.observe(n));
const hoardEl = $('#hoard'), hoardBox = hoardEl.parentElement, badges = $$('.badge');
badges.forEach(b => {
  const disc = $('.disc', b);
  if (!reduce) {
    b.addEventListener('pointermove', e => { const r = disc.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; disc.style.setProperty('--ry', (x * 18).toFixed(1) + 'deg'); disc.style.setProperty('--rx', (-y * 18).toFixed(1) + 'deg'); });
    b.addEventListener('pointerleave', () => { disc.style.setProperty('--rx', '0deg'); disc.style.setProperty('--ry', '0deg'); });
  }
  b.addEventListener('click', e => {
    if (b.classList.contains('got')) { open(A + b.dataset.f + '.webp', b.dataset.n + ' badge'); return; }
    b.classList.add('got'); b.dataset.tip = 'zoom in';
    const n = $$('.badge.got').length; hoardEl.textContent = n;
    hoardBox.classList.remove('bump'); void hoardBox.offsetWidth; hoardBox.classList.add('bump');
    burst(e.clientX, e.clientY, 18);
    if (n === badges.length) { toast('Full hoard! A true dragon.'); burst(innerWidth / 2, innerHeight / 3, 120); }
    else toast(`${b.dataset.n} added to your hoard`);
  });
});
$$('.shot').forEach(b => b.addEventListener('click', () => open(A + b.dataset.src, b.dataset.alt)));
})();
