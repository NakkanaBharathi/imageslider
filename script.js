let currentIndex = 2; // Start from middle image
const slides = document.querySelectorAll('.slide');
const carousel = document.getElementById('carousel');

function updateCarousel() {
  slides.forEach((slide, index) => {
    slide.classList.remove('active');
    if (index === currentIndex) {
      slide.classList.add('active');
    }
  });

  const offset = (slides[0].offsetWidth + 20) * (2 - currentIndex); // center image
  carousel.style.transform = `translateX(${offset}px)`;
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % slides.length;
  updateCarousel();
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  updateCarousel();
}

updateCarousel();
// Initialize

