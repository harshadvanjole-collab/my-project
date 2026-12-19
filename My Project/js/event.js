
let currentIndex = 0;

const images = document.querySelectorAll('.carousel-image');

function showSlide(index) {
    images.forEach((img, i) => {
        img.classList.remove('active');

        if (i === index) {
            img.classList.add('active');
        }
    });
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % images.length;
    showSlide(currentIndex);
}

function prevSlides() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showSlide(currentIndex);
}

// Event Listeners
document.querySelector('.next').addEventListener('click', nextSlide);

document.querySelector('.prev').addEventListener('click', prevSlides);

// Automatic slideshow (optional)
setInterval(nextSlide, 3000);
