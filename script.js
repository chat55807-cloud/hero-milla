/**
 * Элегантный JS Слайдер + Анимация слов (Идеальная гибридная версия)
 */
document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================================
    // 1. РАЗДЕЛЕНИЕ НА СЛОВА (С ХРАНЕНИЕМ <br> И ЖЕЛЕЗНЫМИ ПРОБЕЛАМИ)
    // ==========================================================================
    const titles = document.querySelectorAll('.animate-words');
    
    titles.forEach(title => {
        // Шаг 1: Разрезаем заголовок строго по тегам переноса строки <br>
        const lines = title.innerHTML.split(/<br\s*\/?>/i);
        title.innerHTML = ''; 
        
        let globalWordIndex = 0; 

        lines.forEach((line, lineIndex) => {
            // Очищаем строчку от лишних пробелов по краям
            const trimmedLine = line.trim();
            if (trimmedLine.length === 0) return;

            // Шаг 2: Разрезаем текущую строчку на отдельные слова
            const words = trimmedLine.split(/\s+/);
            
            words.forEach((word, wordIndex) => {
                const span = document.createElement('span');
                span.classList.add('word');
                span.textContent = word;
                
                // Настройка задержки появления каждого слова (плавно, одно за другим)
                // Используем сквозной globalWordIndex, чтобы слова на второй строчке плавно продолжали первую
                span.style.transitionDelay = `${0.15 + (globalWordIndex * 0.08)}s`; 
                
                title.appendChild(span);
                globalWordIndex++;

                // Добавляем настоящий физический пробел в HTML после слова (если оно не последнее в строке)
                if (wordIndex < words.length - 1) {
                    title.appendChild(document.createTextNode(' '));
                }
            });

            // Шаг 3: Если это не последняя строка заголовка, возвращаем физический <br> на место!
            if (lineIndex < lines.length - 1) {
                title.appendChild(document.createElement('br'));
            }
        });
    });


    // ==========================================================================
    // 2. РАБОТА СЛАЙДЕРА
    // ==========================================================================
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.slider-dot');
    let currentSlide = 0;
    let slideInterval;
    const intervalTime = 6000; // Интервал показа слайда 6 секунд

    /**
     * Функция переключения слайдов
     */
    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }

    function nextSlide() {
        let next = currentSlide + 1;
        if (next >= slides.length) {
            next = 0;
        }
        showSlide(next);
    }

    function startAutoPlay() {
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, intervalTime);
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            startAutoPlay();
        });
    });

    // СБРОС ДЛЯ СТАРТА: Сначала убираем активный класс со всех слайдов,
    // чтобы принудительно запустить анимацию появления на первом слайде.
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    // Ждем 200 миллисекунд после загрузки страницы и плавно включаем первый слайд.
    // Теперь анимация первого слайда сработает идеально!
    setTimeout(() => {
        showSlide(0); 
        startAutoPlay();
    }, 200);
});
