// Responsive navigation, active section tracking, subtle reveal effects, and contact form.
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#main-nav');
const navLinks = [...document.querySelectorAll('.nav-link')];

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
}

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    nav?.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Open navigation');
  });
});

const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: '-25% 0px -60% 0px' });

  sections.forEach((section) => sectionObserver.observe(section));

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.section-heading, .service-card, .resume-panel, .project-card, .journal-card, .contact-layout')
    .forEach((element) => {
      element.classList.add('reveal');
      revealObserver.observe(element);
    });
}

const currentYear = new Date().getFullYear();
const year = document.querySelector('#year');
if (year) year.textContent = currentYear;

const backTop = document.querySelector('.back-top');
const updateBackTop = () => backTop?.classList.toggle('visible', window.scrollY > 500);
window.addEventListener('scroll', updateBackTop, { passive: true });
updateBackTop();

// The form opens the visitor's default email app. Replace this address with the real one.
const CONTACT_EMAIL = 'your.email@example.com';
const contactForm = document.querySelector('#contact-form');
contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const name = String(formData.get('name') || '').trim();
  const email = String(formData.get('email') || '').trim();
  const message = String(formData.get('message') || '').trim();

  if (!name || !email || !message) return;

  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  const note = document.querySelector('#form-note');

  if (CONTACT_EMAIL === 'your.email@example.com') {
    if (note) note.textContent = 'Before publishing, replace your.email@example.com in script.js and index.html with your real email address.';
    return;
  }

  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});
