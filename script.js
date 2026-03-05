// script.js
    document.addEventListener('DOMContentLoaded', () => {
      const hamburger = document.querySelector('.hamburger');
      const nav = document.querySelector('.nav');

      hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        nav.classList.toggle('active');
      });
    });
      const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('.nav');

    document.addEventListener('click', (e) => {
      if (
        !e.target.closest('.nav') &&
        !e.target.closest('.hamburger') &&
        nav.classList.contains('active')
      ) {
        hamburger.classList.remove('active');
        nav.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        nav.setAttribute('aria-hidden', 'true');
      }
    });
  