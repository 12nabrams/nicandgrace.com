// Progressive enhancement only: the site works without this file.
document.documentElement.classList.add('js');

// Mobile menu toggle
const toggle = document.querySelector('.nav-toggle');
const links = document.getElementById('nav-links');
if (toggle && links) {
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    links.dataset.open = String(!open);
  });
}

// Countdown ("X days to go")
const countdown = document.getElementById('countdown');
if (countdown && countdown.dataset.date) {
  const [year, month, day] = countdown.dataset.date.split('-').map(Number);
  const eventDate = Date.UTC(year, month - 1, day);
  const today = new Date();
  const todayDate = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  const days = Math.round((eventDate - todayDate) / 86400000);
  if (days > 1) countdown.textContent = `${days} days to go`;
  else if (days === 1) countdown.textContent = 'Tomorrow!';
  else if (days === 0) countdown.textContent = 'Today is the day!';
}
