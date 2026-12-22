'use strict';
const root = document.documentElement;
const theme = document.querySelector('#theme');
const motion = document.querySelector('#motion');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const email = 'itsmerahulseeram@gmail.com';

function remember(key, value) {
  try { localStorage.setItem(key, value); } catch {}
}
function refreshTheme() {
  const light = root.dataset.theme === 'light';
  theme.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
  theme.title = theme.getAttribute('aria-label');
  theme.firstElementChild.textContent = light ? '☾' : '☀';
  document.querySelector('meta[name="theme-color"]').content = light ? '#ead7bb' : '#2e2322';
}
theme.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  remember('portfolio-theme', root.dataset.theme);
  refreshTheme();
});
refreshTheme();
function refreshMotion() {
  motion.setAttribute('aria-pressed', String(root.classList.contains('still') || reduced.matches));
  motion.disabled = reduced.matches;
  motion.title = reduced.matches ? 'Reduced motion follows your device setting' : 'Toggle reduced motion';
}
motion.addEventListener('click', () => {
  remember('motion', root.classList.toggle('still') ? 'off' : 'on');
  refreshMotion();
});
refreshMotion();
reduced.addEventListener('change', refreshMotion);

const filters = document.querySelectorAll('[data-filter]');
function filterWork(category) {
  let visible = 0;
  document.querySelectorAll('[data-cat]').forEach(card => {
    card.hidden = category !== '-1' && card.dataset.cat !== category;
    if (!card.hidden) visible++;
  });
  filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === category)));
  document.querySelector('#filter-status').textContent = visible + ' projects shown';
}
filters.forEach(button => button.addEventListener('click', () => filterWork(button.dataset.filter)));

async function copy(text, status, fallback) {
  try {
    await navigator.clipboard.writeText(text);
    status.textContent = 'Copied.';
  } catch { status.textContent = fallback; }
}
document.querySelector('#copy-email')?.addEventListener('click', () => copy(email, document.querySelector('#copy-status'), 'Select the email address to copy it.'));
if (document.querySelector('#work')) {
  const legacy = {'#case-ai':'ai-procurement','#case-sourcing':'procurement','#case-brand':'brand','#case-expense':'expense-visualization'};
  function openLegacy() {
    if (Object.hasOwn(legacy, location.hash)) location.replace('work/' + legacy[location.hash] + '/index.html');
  }
  openLegacy();
  window.addEventListener('hashchange', openLegacy);
}
