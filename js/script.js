document.addEventListener("DOMContentLoaded", function() {
  const elements = document.querySelectorAll('.hidden');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');

        const imgLeft = entry.target.querySelector('.slide-left-img');
        const imgRight = entry.target.querySelector('.slide-right-img');

        if (imgLeft) imgLeft.classList.add('show');
        if (imgRight) imgRight.classList.add('show');
      }
    });
  }, { threshold: 0.3 });

  elements.forEach(el => observer.observe(el));
});
const heroLogo = document.querySelector('.hero-logo');

window.addEventListener('load', () => {
  setTimeout(() => {
    heroLogo.classList.add('show');
  }, 300);
});

