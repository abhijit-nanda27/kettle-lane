import { HOURS, isOpen, statusText } from './hours.js';

const sign = document.querySelector('#status');
const override = new URLSearchParams(location.search).get('now');
const preview = override ? new Date(override) : null;
const fixed = preview && Number.isFinite(preview.getTime());

function refreshHours() {
  const now = fixed ? preview : new Date();
  sign.dataset.open = String(isOpen(HOURS, now));
  sign.textContent = statusText(HOURS, now);
  const current = document.querySelector('#hours-rows .today');
  const next = document.querySelector('#hours-rows tr[data-day="' + now.getDay() + '"]');
  if (next === current) return;
  if (current) {
    current.classList.remove('today');
    current.querySelector('.today-tag')?.remove();
  }
  next.classList.add('today');
  const marker = document.createElement('span');
  marker.className = 'today-tag';
  marker.textContent = ' (today)';
  next.querySelector('th').append(marker);
}
refreshHours();
if (!fixed) setInterval(refreshHours, 15000);

const button = document.querySelector('.menu-button');
const list = document.querySelector('#site-nav');
function setMenu(open) {
  button.setAttribute('aria-expanded', String(open));
  if (open) list.querySelector('a').focus();
}
button.addEventListener('click', () => setMenu(button.getAttribute('aria-expanded') !== 'true'));
list.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    button.focus();
  }
});
matchMedia('(min-width: 48rem)').addEventListener('change', () => setMenu(false));
