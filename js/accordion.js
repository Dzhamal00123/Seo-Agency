const accordionItems = document.querySelectorAll('.accordion-item');
function closeAllExcept(currentItem) {
    accordionItems.forEach(item => {
        if (item !== currentItem && item.classList.contains('active')) {
            item.classList.remove('active');
            const content = item.querySelector('.accordion-content');
            if (content) {
                content.style.maxHeight = null;
            }
        }
    });
}
// Добавляем обработчик на каждый заголовок
accordionItems.forEach(item => {
    const header = item.querySelector('.accordion-header');
    const content = item.querySelector('.accordion-content');
    const inner = item.querySelector('.accordion-content-inner');

    // При клике на кнопку
    header.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        if (!isActive) {
            // Открываем
            item.classList.add('active');
            content.style.maxHeight = inner.scrollHeight + 'px';
        } else {
            // Закрываем
            item.classList.remove('active');
            content.style.maxHeight = null;
        }
    });
    content.style.maxHeight = null;
});