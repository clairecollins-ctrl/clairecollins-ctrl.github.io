(() => {
  const slides = Array.from(document.querySelectorAll('.gallery-slide'));
  const previous = document.querySelector('.gallery-prev');
  const next = document.querySelector('.gallery-next');
  const counter = document.querySelector('.gallery-count');
  let current = 0;

  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      const active = slideIndex === current;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
    });
    counter.innerHTML = `${String(current + 1).padStart(2, '0')} <span>/</span> ${String(slides.length).padStart(2, '0')}`;
  }

  previous.addEventListener('click', () => showSlide(current - 1));
  next.addEventListener('click', () => showSlide(current + 1));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') showSlide(current - 1);
    if (event.key === 'ArrowRight') showSlide(current + 1);
  });
})();
