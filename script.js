/* ============================================================
   ZAINAB BADAWADA WALA — PORTFOLIO
   script.js
   ============================================================ */

'use strict';

/* ---- Navbar scroll behaviour ---- */
const nav = document.getElementById('mainNav');
function handleNavScroll() {
  nav.classList.toggle('scrolled', window.scrollY > 50);
}
window.addEventListener('scroll', handleNavScroll, { passive: true });

/* ---- Active nav link on scroll ---- */
const sections   = document.querySelectorAll('section[id]');
const navLinks   = document.querySelectorAll('.nav__link[data-section]');

function setActiveLink() {
  const scrollPos = window.scrollY + window.innerHeight * 0.35;
  sections.forEach(section => {
    const top    = section.offsetTop;
    const bottom = top + section.offsetHeight;
    if (scrollPos >= top && scrollPos < bottom) {
      navLinks.forEach(link => {
        link.classList.toggle('active', link.dataset.section === section.id);
      });
    }
  });
}
window.addEventListener('scroll', setActiveLink, { passive: true });
setActiveLink();

/* ---- Smooth-scroll nav links ---- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    closeMobileMenu();
    const offset = nav.offsetHeight + 12;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ---- Mobile menu ---- */
const toggle     = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');

function openMobileMenu() {
  toggle.classList.add('open');
  mobileMenu.classList.add('open');
  document.body.style.overflow = 'hidden';
  toggle.setAttribute('aria-expanded', 'true');
}
function closeMobileMenu() {
  toggle.classList.remove('open');
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
  toggle.setAttribute('aria-expanded', 'false');
}
function toggleMobileMenu() {
  mobileMenu.classList.contains('open') ? closeMobileMenu() : openMobileMenu();
}

toggle.addEventListener('click', toggleMobileMenu);

// Close on Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && mobileMenu.classList.contains('open')) closeMobileMenu();
});

/* ---- Scroll-reveal (IntersectionObserver) ---- */
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
);
revealElements.forEach(el => revealObserver.observe(el));

/* ---- Typewriter effect for hero role ---- */
const roleEl    = document.getElementById('heroRole');
const roles     = [
  'Engineering Student',
  'Web Developer',
  'Programmer',
  'Creative Problem Solver',
  'Tech Enthusiast'
];
let roleIndex   = 0;
let charIndex   = 0;
let deleting    = false;
const PAUSE_END = 2200;
const PAUSE_START = 400;
const TYPE_SPEED  = 60;
const DEL_SPEED   = 35;

function typeRole() {
  const current = roles[roleIndex];
  if (!deleting) {
    roleEl.textContent = current.slice(0, ++charIndex);
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeRole, PAUSE_END);
      return;
    }
  } else {
    roleEl.textContent = current.slice(0, --charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeRole, PAUSE_START);
      return;
    }
  }
  setTimeout(typeRole, deleting ? DEL_SPEED : TYPE_SPEED);
}
if (roleEl) setTimeout(typeRole, 900);

/* ---- Contact form validation & submission ---- */
const contactForm = document.getElementById('contactForm');
const successMsg  = document.getElementById('formSuccess');

function getVal(id)   { return document.getElementById(id).value.trim(); }
function setErr(id, msg) {
  const input = document.getElementById(id);
  const err   = document.getElementById(id + 'Error');
  input.classList.add('error');
  if (err) { err.textContent = msg; err.classList.add('visible'); }
}
function clearErr(id) {
  const input = document.getElementById(id);
  const err   = document.getElementById(id + 'Error');
  input.classList.remove('error');
  if (err) err.classList.remove('visible');
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

if (contactForm) {
  // Clear errors on input
  ['contactName','contactEmail','contactSubject','contactMessage'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', () => clearErr(id));
  });

  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    const name    = getVal('contactName');
    const email   = getVal('contactEmail');
    const subject = getVal('contactSubject');
    const message = getVal('contactMessage');

    if (!name)    { setErr('contactName',    'Please enter your name.');        valid = false; }
    if (!email)   { setErr('contactEmail',   'Please enter your email.');       valid = false; }
    else if (!validateEmail(email)) { setErr('contactEmail', 'Please enter a valid email.'); valid = false; }
    if (!subject) { setErr('contactSubject', 'Please enter a subject.');        valid = false; }
    if (!message) { setErr('contactMessage', 'Please enter your message.');     valid = false; }

    if (!valid) return;

    // Simulate submission (replace with actual backend / EmailJS / Formspree)
    const submitBtn = contactForm.querySelector('.form-submit');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    setTimeout(() => {
      contactForm.reset();
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Message';
      successMsg.classList.add('visible');
      setTimeout(() => successMsg.classList.remove('visible'), 5000);
    }, 1200);
  });
}

/* ---- Cursor glow (desktop only) ---- */
if (window.matchMedia('(pointer: fine)').matches) {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed; pointer-events: none; z-index: 9999;
    width: 300px; height: 300px; border-radius: 50%;
    background: radial-gradient(circle, rgba(124,92,191,0.06) 0%, transparent 70%);
    transform: translate(-50%, -50%);
    transition: opacity 0.3s ease;
    top: -300px; left: -300px;
  `;
  document.body.appendChild(glow);
  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  });
  document.addEventListener('mouseleave', () => { glow.style.opacity = '0'; });
  document.addEventListener('mouseenter', () => { glow.style.opacity = '1'; });
}

/* ---- Year in footer ---- */
const yearEl = document.getElementById('footerYear');
if (yearEl) yearEl.textContent = new Date().getFullYear();
