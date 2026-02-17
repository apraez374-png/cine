// Carousel
let currentSlide = 0;

function showSlide(index) {
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    
    if (slides.length === 0) return;
    
    currentSlide = index;
    
    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(ind => ind.classList.remove('active'));
    
    if (slides[index]) {
        slides[index].classList.add('active');
    }
    if (indicators[index]) {
        indicators[index].classList.add('active');
    }
}

function changeSlide(direction) {
    const slides = document.querySelectorAll('.carousel-slide');
    if (slides.length === 0) return;
    
    currentSlide = (currentSlide + direction + slides.length) % slides.length;
    showSlide(currentSlide);
}

function goToSlide(index) {
    const slides = document.querySelectorAll('.carousel-slide');
    if (index >= 0 && index < slides.length) {
        currentSlide = index;
        showSlide(currentSlide);
    }
}

// Auto-play carousel
let carouselInterval;

function startCarousel() {
    carouselInterval = setInterval(() => {
        changeSlide(1);
    }, 5000);
}

function stopCarousel() {
    if (carouselInterval) {
        clearInterval(carouselInterval);
    }
}

// Iniciar carousel cuando la página esté lista
document.addEventListener('DOMContentLoaded', function() {
    showSlide(0);
    startCarousel();
});

// Make functions globally available
window.showSlide = showSlide;
window.changeSlide = changeSlide;
window.goToSlide = goToSlide;