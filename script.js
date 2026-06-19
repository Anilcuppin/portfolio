/* =========================================
   PORTFOLIO — SCRIPT.JS
   ========================================= */

// ---- Navbar scroll effect ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
});

// ---- Hamburger menu ----
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ---- Typewriter effect ----
const phrases = [
  'Full Stack Developer',
  'Big Data Engineer',
  'ML Enthusiast',
  'Problem Solver',
];
let pi = 0, ci = 0, deleting = false;
const tw = document.getElementById('typewriter');

function typewrite() {
  const current = phrases[pi];
  tw.innerHTML = current.slice(0, ci) + '<span class="cursor">|</span>';
  if (!deleting && ci < current.length) {
    ci++;
    setTimeout(typewrite, 80);
  } else if (!deleting && ci === current.length) {
    deleting = true;
    setTimeout(typewrite, 1800);
  } else if (deleting && ci > 0) {
    ci--;
    setTimeout(typewrite, 45);
  } else {
    deleting = false;
    pi = (pi + 1) % phrases.length;
    setTimeout(typewrite, 300);
  }
}
typewrite();

// ---- Animated counter (hero stats) ----
function animateCounter(el) {
  const target = +el.dataset.target;
  const duration = 1500;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current) + (target >= 10 ? '+' : '+');
    if (current >= target) clearInterval(timer);
  }, 16);
}

// ---- Intersection Observer ----
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      // Counter animation
      if (el.classList.contains('stat-num')) {
        animateCounter(el);
        observer.unobserve(el);
      }
      // Skill card animation
      if (el.classList.contains('skill-card')) {
        const delay = el.dataset.delay || 0;
        setTimeout(() => el.classList.add('visible'), +delay);
        observer.unobserve(el);
      }
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.stat-num').forEach(el => observer.observe(el));
document.querySelectorAll('.skill-card').forEach(el => observer.observe(el));

// ---- Hero Canvas: Particle Network ----
(function () {
  const canvas = document.getElementById('hero-canvas');
  const ctx    = canvas.getContext('2d');

  let W, H, particles, mouse = { x: null, y: null };

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
    init();
  }

  function rand(min, max) { return Math.random() * (max - min) + min; }

  function init() {
    const count = Math.floor((W * H) / 12000);
    particles = Array.from({ length: count }, () => ({
      x: rand(0, W), y: rand(0, H),
      vx: rand(-0.3, 0.3), vy: rand(-0.3, 0.3),
      r: rand(1.5, 3),
      alpha: rand(0.4, 0.9),
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Background gradient
    const bg = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.max(W, H) / 1.5);
    bg.addColorStop(0, 'rgba(20,15,50,0.6)');
    bg.addColorStop(1, 'rgba(8,11,20,0)');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    particles.forEach(p => {
      // Move
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;

      // Mouse attraction
      if (mouse.x !== null) {
        const dx = mouse.x - p.x, dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          p.x += dx * 0.01;
          p.y += dy * 0.01;
        }
      }

      // Draw particle
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(130,110,255,${p.alpha})`;
      ctx.fill();
    });

    // Connect nearby particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i], b = particles[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 120;
        if (dist < maxDist) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(99,102,241,${(1 - dist / maxDist) * 0.4})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  canvas.addEventListener('mousemove', e => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });
  canvas.addEventListener('mouseleave', () => { mouse.x = null; mouse.y = null; });

  resize();
  draw();
})();

// ---- Contact form handler ----
document.getElementById('contact-form').addEventListener('submit', function (e) {
  e.preventDefault();
  const btn = document.getElementById('submit-btn');
  btn.textContent = 'Sending...';
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = 'Send Message 🚀';
    btn.disabled = false;
    this.reset();
    const success = document.getElementById('form-success');
    success.classList.add('show');
    setTimeout(() => success.classList.remove('show'), 4000);
  }, 1500);
});

// ---- Active nav link on scroll ----
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.getAttribute('id');
  });
  navAnchors.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current
      ? 'var(--text)' : '';
  });
});
