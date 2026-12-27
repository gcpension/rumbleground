{
const HEROES = [
  { id: 'cat', c: '#a45cff', name: ['החתול המתנקש', 'Cat Assassin'], role: ['מתנקש', 'Assassin'], trait: ['גנדרן ומכובד. כל פשלה הייתה בכוונה.', 'Vain and dignified. Every mistake was on purpose.'], how: ['מקרוב ומהר, עם שני להבי סהר.', 'Close and fast, with two crescent blades.'], special: ['סופת סהרים שחוצה את כל מי שבדרך.', 'A crescent storm that cuts through everyone in the way.'], only: ['עובר דרך היריבים במקום להיעצר בהם.', 'Passes through his rivals instead of stopping at them.'] },
  { id: 'raccoon', c: '#ff9d1e', name: ['הדביבון המהנדס', 'Raccoon Engineer'], role: ['מהנדס', 'Engineer'], trait: ['ממציא שובב שהפטנטים שלו תמיד מתפוצצים.', 'A mischievous inventor whose gadgets always blow up.'], how: ['מפתח ברגים ענק ובורג לוהט.', 'A giant wrench and a red-hot bolt.'], special: ['פיצוץ לחץ שמעיף את כולם.', 'A pressure blast that throws everyone back.'], only: ['משאיר פצצות בכל גלגול, ומפעיל את כולן יחד.', 'Leaves gadgets on every roll and sets them all off at once.'] },
  { id: 'fox', c: '#27c777', name: ['השועלה הקשתית', 'Fox Archer'], role: ['קשתית', 'Archer'], trait: ['שוויצרית שמכוונת עם מבט לקהל.', 'A show-off who aims with her eyes on the crowd.'], how: ['מרחוק, עם חיצים מדויקים.', 'From afar, with precise arrows.'], special: ['מניפה של חמישה חיצים.', 'A fan of five arrows.'], only: ['הטווח הארוך ביותר במשחק.', 'The longest reach in the game.'] },
  { id: 'panda', c: '#f0435a', name: ['הפנדה הרוקטייר', 'Panda Rocketeer'], role: ['רוקטייר', 'Rocketeer'], trait: ['רגוע לגמרי. רק זיקוקים מרגשים אותו.', 'Calm to the bone. Only fireworks excite him.'], how: ['רקטות שנוחתות על סימון ברצפה.', 'Rockets that land on a mark on the ground.'], special: ['שש רקטות בזו אחר זו.', 'Six rockets, one after the other.'], only: ['הרקטות עוברות מעל מחסומים.', 'His rockets fly over cover.'] },
  { id: 'owl', c: '#3f8cff', name: ['הינשוף הקוסם', 'Owl Mage'], role: ['קוסם', 'Mage'], trait: ['יודע הכול שמתבלבל בין הכוכבים.', 'A know-it-all who gets lost in the stars.'], how: ['קסמי כוכבים ממרחק.', 'Star magic from a distance.'], special: ['כוכב שנופל על המקום של היריב.', "A star that falls on his rival's place."], only: ['המתקפות שלו מגיעות מלמעלה.', 'His attacks come from above.'] },
  { id: 'imp', c: '#ff5a26', name: ['השדון התותחן', 'Imp Cannoneer'], role: ['תותחן', 'Cannoneer'], trait: ['עושה צרות, ונבהל מהתותח של עצמו.', 'A troublemaker, scared of his own cannon.'], how: ['כדורי תותח שקופצים מקירות.', 'Cannonballs that bounce off walls.'], special: ['מטח שלם בבת אחת.', 'A whole broadside at once.'], only: ['פוגע גם מעבר לפינה.', 'Hits round corners.'] },
  { id: 'golem', c: '#63b957', name: ['גולם האבן', 'Stone Golem'], role: ['ענק', 'Giant'], trait: ['עתיק ועדין. שומר על הפרחים שעל הכתפיים.', 'Ancient and gentle. Careful with the flowers on his shoulders.'], how: ['מכות כבדות ואבן מתגלגלת.', 'Heavy blows and a rolling stone.'], special: ['רעידת אדמה סביבו.', 'An earthquake all round him.'], only: ['השורשים שלו תופסים יריבים במקום.', 'His roots hold rivals in place.'] },
  { id: 'mushroom', c: '#e0433f', name: ['הפטרייה המרפאה', 'Mushroom Healer'], role: ['מרפא', 'Healer'], trait: ['ביישן, ישנוני ומלא שיהוקים.', 'Shy, sleepy and full of hiccups.'], how: ['ענני נבגים ופנס מסתובב.', 'Clouds of spores and a swinging lantern.'], special: ['שיהוק ענק שמעיף יריבים.', 'A giant hiccup that throws rivals back.'], only: ['היחיד שמרפא את הקבוצה.', 'The only one who heals his team.'] },
  { id: 'trickster', c: '#8f86c9', name: ['הליצן המתעתע', 'Trickster'], role: ['תעתוען', 'Trickster'], trait: ['אף פעם לא איפה שמסתכלים.', 'Never where you look.'], how: ['קלפים חדים שנזרקים במניפה.', 'Sharp cards thrown in a fan.'], special: ['מעגל קלפים מכל הכיוונים.', 'A ring of cards on every side.'], only: ['משאיר אחריו כפיל שמתפוצץ.', 'Leaves a double behind that blows up.'] }
];
const $ = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)], root = document.documentElement;
let en = false, now = 0, frame = 0;
try { en = localStorage.getItem('rg-lang') === 'en'; } catch { }
all('[data-en]').forEach(e => e.dataset.he = e.textContent);

$('.faces').innerHTML = HEROES.map((h, i) => `<button type="button" role="tab" data-i="${i}"><img src="i/face-${h.id}.webp" width="72" height="72" alt=""></button>`).join('');
function hero() {
  const h = HEROES[now], k = en ? 1 : 0; $('#heroes').style.setProperty('--hc', h.c);
  for (const f of ['name', 'role', 'trait', 'how', 'special', 'only']) $('#' + f).textContent = h[f][k];
  $('#pic').src = `i/hero-${h.id}.webp`; $('.spin').ariaLabel = h.name[k]; all('.faces button').forEach((b, i) => { b.setAttribute('aria-selected', i === now); b.setAttribute('aria-label', HEROES[i].name[k]); });
}
function speak() { root.lang = en ? 'en' : 'he'; root.dir = en ? 'ltr' : 'rtl'; all('[data-en]').forEach(e => e.textContent = en ? e.dataset.en : e.dataset.he); $('#lang').textContent = en ? 'עברית' : 'English'; $('#lang').setAttribute('aria-label', en ? 'מעבר לעברית' : 'Switch to English'); hero(); }
$('#lang').onclick = () => { en = !en; try { localStorage.setItem('rg-lang', en ? 'en' : 'he'); } catch { } speak(); };
$('.faces').onclick = e => { const b = e.target.closest('button'); if (!b) return; now = +b.dataset.i; turn(0); hero(); };

/* 24 pictures of each hero, all the way round; they load at the first touch */
const spin = $('.spin'), sheet = $('#sheet'), ready = {}; let from = null;
function turn(f) { frame = ((f % 24) + 24) % 24; const i = Math.round(frame) % 24; sheet.style.backgroundPosition = `${i % 6 * 20}% ${(i / 6 | 0) * 100 / 3}%`; spin.classList.toggle('turned', i !== 0 && ready[HEROES[now].id] === 2); }
function load() { const id = HEROES[now].id, url = `i/turn-${id}.webp`; if (ready[id] === 2) { sheet.style.backgroundImage = `url(${url})`; return; } if (ready[id]) return; ready[id] = 1; const m = new Image(); m.onload = () => { ready[id] = 2; if (HEROES[now].id === id) { sheet.style.backgroundImage = `url(${url})`; turn(frame); } }; m.onerror = () => ready[id] = 0; m.src = url; }
spin.addEventListener('pointerdown', e => { load(); from = { x: e.clientX, f: frame }; try { spin.setPointerCapture(e.pointerId); } catch { } });
spin.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') load(); if (from) turn(from.f + (e.clientX - from.x) / spin.clientWidth * 26); });
for (const t of ['pointerup', 'pointercancel']) spin.addEventListener(t, () => from = null);
spin.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { load(); turn(frame + d); e.preventDefault(); } });

/* films run only while they are on screen */
const still = matchMedia('(prefers-reduced-motion:reduce)').matches, eye = new IntersectionObserver(l => l.forEach(x => { if (x.isIntersecting && !still) x.target.play().catch(() => { }); else x.target.pause(); }), { threshold: .25 });
all('video').forEach(v => { v.muted = true; eye.observe(v); });
speak();
}
