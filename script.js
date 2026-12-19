/* ============================================
   HAMBURGER MENU
   ============================================ */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  if (navLinks.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

// Close menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => {
      s.style.transform = '';
      s.style.opacity   = '';
    });
  });
});

/* ============================================
   NAVBAR SCROLL STYLE
   ============================================ */
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,0.12)';
  } else {
    navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.07)';
  }

  updateBackToTop();
}, { passive: true });

const backToTop = document.querySelector('.back-to-top');
function updateBackToTop() {
  backToTop.classList.toggle('is-visible', window.scrollY > 300);
}
updateBackToTop();

/* ============================================
   ACTIVE NAV LINK ON SCROLL
   ============================================ */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const observerOptions = {
  root: null,
  rootMargin: '-40% 0px -55% 0px',
  threshold: 0
};

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, observerOptions);

sections.forEach(s => sectionObserver.observe(s));

// Add active style
const style = document.createElement('style');
style.textContent = `.nav-links a.active { color: #4CAF50; }
.nav-links a.active::after { width: 100%; }`;
document.head.appendChild(style);

/* ============================================
   SKILL BARS — ANIMATE ON SCROLL
   ============================================ */
const skillFills = document.querySelectorAll('.skill-fill');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target;
      fill.style.width = fill.dataset.width + '%';
      skillObserver.unobserve(fill);
    }
  });
}, { threshold: 0.3 });

skillFills.forEach(fill => skillObserver.observe(fill));

/* ============================================
   SCROLL REVEAL ANIMATIONS
   ============================================ */
const revealStyle = document.createElement('style');
revealStyle.textContent = `
  .reveal {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.7s ease, transform 0.7s ease;
  }
  .reveal.visible {
    opacity: 1;
    transform: translateY(0);
  }
  .reveal-left {
    opacity: 0;
    transform: translateX(-40px);
    transition: opacity 0.7s ease, transform 0.7s ease;
  }
  .reveal-left.visible {
    opacity: 1;
    transform: translateX(0);
  }
  .reveal-right {
    opacity: 0;
    transform: translateX(40px);
    transition: opacity 0.7s ease, transform 0.7s ease;
  }
  .reveal-right.visible {
    opacity: 1;
    transform: translateX(0);
  }
`;
document.head.appendChild(revealStyle);

// Add reveal classes
document.querySelectorAll('.service-card').forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = (i * 0.08) + 's';
});
document.querySelectorAll('.port-card').forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = (i * 0.1) + 's';
});
document.querySelectorAll('.stat').forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = (i * 0.12) + 's';
});
document.querySelectorAll('.skill-item').forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = (i * 0.1) + 's';
});
document.querySelector('.about-avatar-wrap')?.classList.add('reveal-left');
document.querySelector('.about-content')?.classList.add('reveal-right');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});

/* ============================================
   COUNTER ANIMATION — STATS
   ============================================ */
function animateCounter(el, target, suffix = '+') {
  let start = 0;
  const duration = 1500;
  const step = (target / duration) * 16;

  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target + suffix;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start) + suffix;
    }
  }, 16);
}

const statNums = document.querySelectorAll('.stat-num');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const text = el.textContent;
      const num = parseInt(text);
      const suffix = text.replace(/[0-9]/g, '');
      animateCounter(el, num, suffix);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

statNums.forEach(n => counterObserver.observe(n));

/* ============================================
   CONTACT FORM — TOAST
   ============================================ */
function handleSubmit(e) {
  e.preventDefault();

  // Create toast if not exists
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = '✅ Message sent! I\'ll reply soon.';
    document.body.appendChild(toast);
  }

  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => toast.classList.remove('show'), 3500);

  e.target.reset();
}

/* ============================================
   SMOOTH SCROLL FOR OLDER BROWSERS
   ============================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

function revealImageWhenLoaded(selector, containerSelector, loadedClass) {
  document.querySelectorAll(selector).forEach(image => {
    const container = image.closest(containerSelector);
    const reveal = () => {
      if (image.naturalWidth > 0) container.classList.add(loadedClass);
    };

    image.addEventListener('load', reveal, { once: true });
    if (image.complete) reveal();
  });
}

revealImageWhenLoaded('.project-preview img', '.project-preview', 'has-image');
revealImageWhenLoaded('.hero-avatar img', '.hero-avatar', 'has-portrait');
