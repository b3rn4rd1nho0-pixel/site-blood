document.documentElement.classList.add('js');

// ================= REVEAL =================
const revealEls = document.querySelectorAll('.reveal');
function show(el) {
  const d = parseInt(el.dataset.delay || 0, 10);
  setTimeout(() => el.classList.add('visible'), d);
}
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { show(entry.target); io.unobserve(entry.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('visible'));
}

// ================= NAVBAR =================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ================= PARALLAX =================
const parallaxLayer = document.getElementById('parallaxLayer');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  parallaxLayer.style.transform = `translateY(${y * 0.25}px)`;
}, { passive: true });

// ================= NEVE CAINDO =================
const canvas = document.getElementById('snow');
const ctx = canvas.getContext('2d');
let W, H, flakes = [];
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function resize() { W = canvas.width = innerWidth; H = canvas.height = innerHeight; }

function createFlake() {
  return {
    x: Math.random() * W,
    y: -10 - Math.random() * 50,
    r: Math.random() * 2.2 + 0.6,
    speedY: Math.random() * 1.2 + 0.4,
    drift: (Math.random() - 0.5) * 0.6,
    alpha: Math.random() * 0.55 + 0.25,
    phase: Math.random() * Math.PI * 2
  };
}

function initFlakes() {
  flakes = [];
  const count = Math.min(90, Math.floor(W / 14));
  for (let i = 0; i < count; i++) {
    const f = createFlake();
    f.y = Math.random() * H;
    flakes.push(f);
  }
}

function drawSnow() {
  ctx.clearRect(0, 0, W, H);
  flakes.forEach((f) => {
    f.y += f.speedY;
    f.x += Math.sin(f.phase) * 0.4 + f.drift;
    f.phase += 0.02;
    if (f.y > H + 10) {
      Object.assign(f, createFlake());
      f.y = -10;
    }
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(237, 242, 247, ${f.alpha})`;
    ctx.shadowColor = 'rgba(164, 138, 212, 0.8)';
    ctx.shadowBlur = 10;
    ctx.fill();
  });
  ctx.shadowBlur = 0;
  if (!reduce) requestAnimationFrame(drawSnow);
}

if (canvas && !reduce) {
  resize(); initFlakes(); requestAnimationFrame(drawSnow);
  addEventListener('resize', () => { resize(); initFlakes(); });
}
