/* Every block checks that its elements exist, so one script works on all 4 pages. */

/* ===== THEME TOGGLE ===== */
const root = document.documentElement;
const themeBtn = document.getElementById('themeBtn');
if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    localStorage.setItem('theme', next);
  });
}

/* ===== MOBILE MENU ===== */
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
if (burger && menu) {
  burger.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }));
}

/* ===== SCROLL PROGRESS BAR + NAVBAR SHADOW ===== */
const bar = document.getElementById('progress');
const header = document.getElementById('header');
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  if (bar) bar.style.width = (max > 0 ? scrollY / max * 100 : 0) + '%';
  if (header) header.classList.toggle('scrolled', scrollY > 10);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ===== ROTATING HERO WORD (home only) ===== */
const rotor = document.getElementById('rotor');
if (rotor) {
  const words = ['clear', 'secure', 'instant', 'fair'];
  let w = 0;
  setInterval(() => {
    rotor.classList.add('out');
    setTimeout(() => { w = (w + 1) % words.length; rotor.textContent = words[w]; rotor.classList.remove('out'); }, 300);
  }, 2500);
}

/* ===== ANIMATED COUNTER ===== */
function count(el) {
  const target = +el.dataset.target;
  const step = Math.ceil(target / 60);
  let n = 0;
  const timer = setInterval(() => {
    n = Math.min(n + step, target);
    el.textContent = n.toLocaleString();
    if (n >= target) clearInterval(timer);
  }, 25);
}

/* ===== SCROLL REVEAL (IntersectionObserver) ===== */
document.querySelectorAll('.grid').forEach(grid => {
  [...grid.children].forEach((card, i) => {
    card.classList.add('reveal');
    card.style.transitionDelay = (i * 90) + 'ms';
  });
});
document.querySelectorAll('.dash').forEach(d => d.classList.add('reveal'));
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('show');
    e.target.querySelectorAll('.counter').forEach(count);
    setTimeout(() => { e.target.style.transitionDelay = '0ms'; }, 1200); // keep hover snappy
    io.unobserve(e.target);
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ===== FAQ ACCORDION (home only) ===== */
document.querySelectorAll('.faq-q').forEach(btn => btn.addEventListener('click', () => {
  const panel = document.getElementById(btn.getAttribute('aria-controls'));
  const open = btn.getAttribute('aria-expanded') === 'true';
  btn.setAttribute('aria-expanded', !open);
  panel.classList.toggle('open', !open);
}));

/* ===== TESTIMONIALS SLIDER (home only) ===== */
const slides = document.querySelectorAll('.slide');
if (slides.length) {
  let current = 0;
  const showSlide = (n) => {
    slides[current].classList.remove('active');
    current = (n + slides.length) % slides.length;
    slides[current].classList.add('active');
  };
  const nextBtn = document.getElementById('next');
  const prevBtn = document.getElementById('prev');
  if (nextBtn) nextBtn.addEventListener('click', () => showSlide(current + 1));
  if (prevBtn) prevBtn.addEventListener('click', () => showSlide(current - 1));
  setInterval(() => showSlide(current + 1), 7000);
}

/* ===== FEATURE FILTER (features page only) ===== */
const filterBtns = document.querySelectorAll('[data-filter]');
filterBtns.forEach(btn => btn.addEventListener('click', () => {
  filterBtns.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
  btn.classList.add('active');
  btn.setAttribute('aria-pressed', 'true');
  document.querySelectorAll('.feature').forEach(card => {
    const hide = btn.dataset.filter !== 'all' && card.dataset.cat !== btn.dataset.filter;
    card.classList.toggle('hide', hide);
  });
}));

/* ===== PRICING CALCULATOR (pricing page only) ===== */
const tx = document.getElementById('tx');
const plan = document.getElementById('plan');
if (tx && plan) {
  const plans = {
    basic: { base: 0, fee: 0.30 },
    pro: { base: 29, fee: 0.20 },
    business: { base: 99, fee: 0.10 }
  };
  const calc = () => {
    const n = +tx.value;
    const p = plans[plan.value];
    const total = p.base + n * p.fee;
    document.getElementById('txOut').textContent = n.toLocaleString();
    const totalEl = document.getElementById('total');
    totalEl.textContent = '$' + total.toFixed(2);
    document.getElementById('perTx').textContent = '$' + (total / n).toFixed(3);
    totalEl.classList.remove('pop'); void totalEl.offsetWidth; totalEl.classList.add('pop');
  };
  tx.addEventListener('input', calc);
  plan.addEventListener('change', calc);
  calc();
}

/* ===== CONTACT FORM VALIDATION (contact page only) ===== */
const form = document.getElementById('form');
if (form) {
  const rules = {
    name: v => v.trim().length >= 2 || 'Please enter your name.',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Please enter a valid email.',
    msg: v => v.trim().length >= 10 || 'Message must be at least 10 characters.'
  };
  const check = (id) => {
    const input = document.getElementById(id);
    const result = rules[id](input.value);
    document.getElementById(id + 'Err').textContent = result === true ? '' : result;
    input.classList.toggle('invalid', result !== true);
    input.classList.toggle('valid', result === true);
    input.setAttribute('aria-invalid', result !== true);
    return result === true;
  };
  Object.keys(rules).forEach(id => document.getElementById(id).addEventListener('input', () => check(id)));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const allOk = Object.keys(rules).map(check).every(Boolean);
    document.getElementById('ok').textContent = allOk ? 'Thank you! Your message has been sent.' : '';
    if (allOk) {
      form.reset();
      document.querySelectorAll('.valid').forEach(el => el.classList.remove('valid'));
    }
  });
}