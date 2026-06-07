// Получаем элементы
const slide1 = document.getElementById('slide1');
const slide2 = document.getElementById('slide2');
const slide3 = document.getElementById('slide3');
const slide4 = document.getElementById('slide4');
const slide5 = document.getElementById('slide5');
const track = document.querySelector('.slider-track');

function goToPage(pageIndex) {
    const cardWidth = document.querySelector('.testimonial-card').offsetWidth;
    const gap = 40;  
    const cardsPerPage = 3;
    const offset = pageIndex * (cardWidth + gap) * cardsPerPage;
    track.style.transform = `translateX(-${offset}px)`;
}

slide1.addEventListener('change', () => goToPage(0));
slide2.addEventListener('change', () => goToPage(1));
slide3.addEventListener('change', () => goToPage(2));
slide4.addEventListener('change', () => goToPage(3));
slide5.addEventListener('change', () => goToPage(4));

window.addEventListener('load', () => {
    goToPage(0);
});
