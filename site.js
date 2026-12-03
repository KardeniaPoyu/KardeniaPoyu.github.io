const page = document.documentElement;
const theme = document.querySelector('#theme');
const menu = document.querySelector('#menu');
const nav = document.querySelector('nav');
const languages = document.querySelector('.language');
const cite = document.querySelector('#cite');
const citation = document.querySelector('#citation');

function setTheme(dark) {
  page.classList.toggle('dark', dark);
  theme.setAttribute('aria-pressed', dark);
  document.querySelector('meta[name="theme-color"]').content = dark ? '#1d1b21' : '#fdfcfa';
}
setTheme(page.classList.contains('dark'));
theme.addEventListener('click', () => {
  setTheme(!page.classList.contains('dark'));
  try {
    localStorage.setItem('theme', page.classList.contains('dark') ? 'dark' : 'light');
  } catch {}
});

function showMenu(open) {
  menu.setAttribute('aria-expanded', open);
  nav.classList.toggle('open', open);
  if (open) languages.open = false;
}
menu.addEventListener('click', () => showMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) showMenu(false);
  if (!languages.contains(event.target)) languages.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    showMenu(false);
    menu.focus();
  }
});

const anchors = [...nav.querySelectorAll('a')];
const sections = anchors.map(link => document.querySelector(link.hash));
function highlightSection() {
  const atEnd = window.scrollY + innerHeight >= page.scrollHeight - 2;
  const target = sections.find(section => '#' + section.id === location.hash);
  const current = atEnd
    ? (target && target.getBoundingClientRect().top >= 60 ? target : sections.at(-1))
    : sections.findLast(section => section.getBoundingClientRect().top <= 125);
  for (const [i, link] of anchors.entries()) {
    if (sections[i] === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
addEventListener('scroll', highlightSection, { passive: true });
addEventListener('resize', highlightSection);
addEventListener('hashchange', highlightSection);
highlightSection();

cite.addEventListener('click', () => {
  citation.hidden = !citation.hidden;
  cite.setAttribute('aria-expanded', !citation.hidden);
});
const feedback = citation.querySelector('.feedback');
let clearMessage;
citation.addEventListener('clipboard-copy', () => {
  feedback.textContent = {en:'Copied', zh:'已复制', ja:'コピーしました'}[page.lang];
  clearTimeout(clearMessage);
  clearMessage = setTimeout(() => { feedback.textContent = ''; }, 2000);
});
for (const date of document.querySelectorAll('.writing time')) {
  date.textContent = new Intl.DateTimeFormat(page.lang, {
    day:'numeric', month:'short', year:'numeric', timeZone:'UTC',
  }).format(new Date(date.dateTime));
}
