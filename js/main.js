//Hamburger drop down
const hamburger = document.querySelector('.hamburger');
const navMobile  = document.querySelector('.nav-mobile');
hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navMobile.classList.toggle('open');
});

const page = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(a => {
  if (a.getAttribute('href') === page) a.classList.add('active');
});

function showToast(msg, type = '') {
  const t = Object.assign(document.createElement('div'), {
    className: 'toast ' + type,
    textContent: msg
  });
  t.style.animation = 'fadeInUp 0.3s ease';
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3500);
}

const form = document.getElementById('contactForm');
form?.addEventListener('submit', e => {
  e.preventDefault();
  let ok = true;
  const rules = [
    { id: 'name',    test: v => v.trim().length >= 2,                       msg: 'Enter your name.' },
    { id: 'email',   test: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()), msg: 'Enter a valid email.' },
    { id: 'phone',   test: v => v.trim() === '' || /^[\d\s\-()+]{7,}$/.test(v), msg: 'Invalid phone number.' },
    { id: 'message', test: v => v.trim().length >= 10,                      msg: 'Message is too short.' },
  ];
  rules.forEach(({ id, test, msg }) => {
    const el  = document.getElementById(id);
    const err = document.getElementById(id + 'Err');
    const valid = el && test(el.value);
    el?.classList.toggle('error', !valid);
    el?.classList.toggle('ok', !!valid);
    if (err) { err.textContent = msg; err.classList.toggle('show', !valid); }
    if (!valid) ok = false;
  });
  if (!ok) { showToast('Please fix the errors above.', 'error'); return; }
  const btn = form.querySelector('button[type=submit]');
  btn.disabled = true; btn.textContent = 'Sending…';
  setTimeout(() => {
    btn.disabled = false; btn.textContent = 'Send Message';
    form.reset();
    form.querySelectorAll('.form-control').forEach(f => f.classList.remove('ok', 'error'));
    showToast('Message sent! We\'ll be in touch soon.', 'success');
  }, 1500);
});
