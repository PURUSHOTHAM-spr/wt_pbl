// script.js
document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const hamburger = document.querySelector('.hamburger-menu');
  const header = document.querySelector('.header');
  const nav = document.querySelector('.navbar-center'); // <nav> container

  if (hamburger && header && nav) {
    // a11y
    hamburger.setAttribute('role', 'button');
    hamburger.setAttribute('aria-controls', 'primary-navigation');
    hamburger.setAttribute('aria-expanded', 'false');

    hamburger.addEventListener('click', () => {
      const isOpen = header.classList.toggle('nav-open');
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // FAQ Accordion (existing, keep)
  const accordionHeaders = document.querySelectorAll('.accordion-header');
  accordionHeaders.forEach(header => {
    const content = header.nextElementSibling;
    header.setAttribute('aria-expanded', 'false');
    if (content) content.setAttribute('hidden', '');
    header.addEventListener('click', () => {
      const expanded = header.getAttribute('aria-expanded') === 'true';
      header.setAttribute('aria-expanded', String(!expanded));
      if (content) {
        if (expanded) content.setAttribute('hidden', '');
        else content.removeAttribute('hidden');
      }
      header.classList.toggle('active');
    });
  });
});