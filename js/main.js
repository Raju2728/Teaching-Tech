/* ============================================
   CodeCraft Academy — Main JS
   Navigation, Theme Toggle, Scroll Animations
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initMobileNav();
  initScrollReveal();
  initNavScroll();
  initSmoothScroll();
  initTipOfTheDay();
  initCopyButtons();
});

/* --- Theme Toggle --- */
function initThemeToggle() {
  const toggle = document.getElementById('theme-toggle');
  if (!toggle) return;

  const saved = localStorage.getItem('codecraft-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  updateThemeIcon(toggle, saved);

  toggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('codecraft-theme', next);
    updateThemeIcon(toggle, next);
  });
}

function updateThemeIcon(btn, theme) {
  btn.textContent = theme === 'dark' ? '☀️' : '🌙';
  btn.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
}

/* --- Mobile Navigation --- */
function initMobileNav() {
  const toggle = document.getElementById('mobile-nav-toggle');
  const links = document.getElementById('nav-links');
  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    toggle.textContent = isOpen ? '✕' : '☰';
    toggle.setAttribute('aria-expanded', isOpen);
  });

  // Close on link click
  links.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.textContent = '☰';
      toggle.setAttribute('aria-expanded', false);
    });
  });
}

/* --- Scroll Reveal (Intersection Observer) --- */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  elements.forEach(el => observer.observe(el));
}

/* --- Nav Background on Scroll --- */
function initNavScroll() {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  const handleScroll = () => {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/* --- Smooth Scroll for anchor links --- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

/* --- Tip of the Day --- */
const tips = [
  "Always use semantic HTML tags like <code>&lt;header&gt;</code>, <code>&lt;main&gt;</code>, and <code>&lt;footer&gt;</code> — they help screen readers and search engines understand your page.",
  "You can use <code>em</code> units for responsive font sizes that scale with the user's browser settings.",
  "The <code>alt</code> attribute on images isn't optional — it's essential for accessibility. Describe what the image shows!",
  "CSS Flexbox makes centering elements easy: use <code>display: flex; justify-content: center; align-items: center;</code>.",
  "Use <code>border-box</code> box-sizing to make element sizing more intuitive — padding won't add to the width!",
  "The <code>&lt;label&gt;</code> element is linked to inputs via the <code>for</code> attribute — clicking the label focuses the input.",
  "CSS variables (custom properties) let you define reusable values like <code>--primary-color: #7c3aed;</code> and use them everywhere.",
  "HTML comments look like <code>&lt;!-- comment --&gt;</code> and are great for leaving notes in your code.",
  "You can use <code>:hover</code> pseudo-class in CSS to add interactive effects when users mouse over elements.",
  "The <code>transition</code> property in CSS lets you animate changes smoothly instead of instant jumps."
];

function initTipOfTheDay() {
  const tipEl = document.getElementById('tip-text');
  if (!tipEl) return;

  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
  tipEl.innerHTML = tips[dayOfYear % tips.length];
}

/* --- Copy Code Button --- */
function initCopyButtons() {
  document.querySelectorAll('.code-block__copy').forEach(btn => {
    btn.addEventListener('click', () => {
      const codeBlock = btn.closest('.code-block');
      const code = codeBlock.querySelector('code').textContent;

      navigator.clipboard.writeText(code).then(() => {
        const original = btn.textContent;
        btn.textContent = '✓ Copied!';
        btn.style.color = 'var(--clr-success)';
        setTimeout(() => {
          btn.textContent = original;
          btn.style.color = '';
        }, 2000);
      });
    });
  });
}

/* --- Toast Notification --- */
function showToast(icon, title, message, duration = 4000) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    toast.innerHTML = `
      <span class="toast__icon"></span>
      <div class="toast__content">
        <div class="toast__title"></div>
        <p class="toast__message"></p>
      </div>
    `;
    document.body.appendChild(toast);
  }

  toast.querySelector('.toast__icon').textContent = icon;
  toast.querySelector('.toast__title').textContent = title;
  toast.querySelector('.toast__message').textContent = message;

  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  setTimeout(() => {
    toast.classList.remove('show');
  }, duration);
}

/* --- XP Badge Update --- */
function updateNavXP() {
  const badge = document.getElementById('nav-xp');
  if (!badge) return;

  const progress = JSON.parse(localStorage.getItem('codecraft-progress') || '{}');
  const xp = progress.xp || 0;
  badge.textContent = `${xp} XP`;
}

// Update on load
document.addEventListener('DOMContentLoaded', updateNavXP);
