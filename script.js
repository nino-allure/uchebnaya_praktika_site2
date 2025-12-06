function CreateSkidki() {
    const skidkiHTML = `
        <div class="skidki-modal" id="skidki-modal">
            <div class="modal-content">
                <button class="close-btn" onclick="closeModal_skidki()">×</button>
                <h2>Скидки</h2>
                <input type="email" placeholder="Email" required>
                <p>Укажите почту для получения выгодных предложений</p>
                <button type="submit" class="submit-btn">Продолжить</button>
            </div>
        </div>
    `;
    document.getElementById('modalContainer').innerHTML = skidkiHTML;
}

function openModal_skidki() {
    CreateSkidki();
    setTimeout(() => {
        document.getElementById('skidki-modal').classList.add('active');
    }, 10);
}

function closeModal_skidki() {
    const modal = document.getElementById('skidki-modal');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}

document.addEventListener('click', (e) => {
    if (e.target.classList.contains('skidki-modal')) {
        closeModal_skidki();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.getElementById('skidki-modal')) {
        closeModal_skidki();
    }
});

function CreatePrice() {
    const priceHTML = `
        <div class="price-modal" id="price-modal">
            <div class="modal-content">
                <button class="close-btn" onclick="closeModal_price()">×</button>
                <h2>Примерная цена страховки:</h2>
                <p>28 000 руб.</p>
                <input type="email" placeholder="Email" required>
                <p>Укажите почту для получения дополнительной информации</p>
                <button type="submit" class="submit-btn">Продолжить</button>
            </div>
        </div>
    `;
    document.getElementById('modalContainer').innerHTML = priceHTML;
}

function openModal_price() {
    CreatePrice();
    setTimeout(() => {
        document.getElementById('price-modal').classList.add('active');
    }, 10);
}

function closeModal_price() {
    const modal = document.getElementById('price-modal');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}

document.addEventListener('click', (e) => {
    if (e.target.classList.contains('price-modal')) {
        closeModal_price();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.getElementById('price-modal')) {
        closeModal_price();
    }
});




/* burger */
function openModal_burger() {
    // Создаем или находим мобильное меню
    let mobileMenu = document.getElementById('mobile-menu');
    if (!mobileMenu) {
        mobileMenu = document.createElement('div');
        mobileMenu.id = 'mobile-menu';
        mobileMenu.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.225); /* Полупрозрачный фон */
            backdrop-filter: blur(3px); /* Блюр фона */
            -webkit-backdrop-filter: blur(5px);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        
        mobileMenu.innerHTML = `
            <button onclick="closeModal_burger()" style="
                position: absolute;
                top: 30px;
                right: 30px;
                background: none;
                border: none;
                color: white;
                font-size: 36px;
                cursor: pointer;
                z-index: 10000;
                width: 40px;
                height: 40px;
                display: flex;
                align-items: center;
                justify-content: center;
            ">×</button>
            
            <div style="
                background: rgba(255, 255, 255, 0.1); /* Светлый фон для контента */
                border-radius: 20px;
                padding: 60px 40px;
                backdrop-filter: blur(20px);
                -webkit-backdrop-filter: blur(20px);
                border: 1px solid rgba(255, 255, 255, 0.5);
                box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
                max-width: 90%;
                width: 400px;
            ">
                <nav style="display: flex; flex-direction: column; gap: 30px; text-align: center; margin-bottom: 40px;">
                    <div style="display: flex; flex-direction: column; gap: 8px; align-items: center;">
                        <p style="
                            color: white; 
                            font-size: 24px; 
                            margin: 0; 
                            cursor: pointer; 
                            font-weight: 500;
                            transition: color 0.3s;
                            padding: 10px 0;
                        " 
                        onmouseover="this.style.color='#ccc'" 
                        onmouseout="this.style.color='white'"
                        onclick="closeModal_burger()">Продукты</p>
                        <div style="
                            width: 20px; 
                            height: 2px; 
                            background: rgba(255, 255, 255, 0.5); 
                            border-radius: 1px;
                        "></div>
                    </div>
                    
                    <p style="
                        color: white; 
                        font-size: 24px; 
                        margin: 0; 
                        cursor: pointer; 
                        font-weight: 500;
                        transition: color 0.3s;
                        padding: 10px 0;
                    " 
                    onmouseover="this.style.color='#ccc'" 
                    onmouseout="this.style.color='white'"
                    onclick="closeModal_burger()">Отзывы</p>
                    
                    <p style="
                        color: white; 
                        font-size: 24px; 
                        margin: 0; 
                        cursor: pointer; 
                        font-weight: 500;
                        transition: color 0.3s;
                        padding: 10px 0;
                    " 
                    onmouseover="this.style.color='#ccc'" 
                    onmouseout="this.style.color='white'"
                    onclick="closeModal_burger()">Партнерам</p>
                </nav>
                
                <div onclick="openModal_skidki(); closeModal_burger();" style="
                    border: 2px solid rgba(255, 255, 255, 0.3);
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                    width: 100%;
                    height: 56px;
                    cursor: pointer;
                    font-size: 18px;
                    font-weight: 500;
                    background: rgba(255, 255, 255, 0.1);
                    transition: all 0.3s;
                    margin-top: 20px;
                " 
                onmouseover="this.style.background='rgba(255, 255, 255, 0.2)'; this.style.borderColor='rgba(255, 255, 255, 0.5)'" 
                onmouseout="this.style.background='rgba(255, 255, 255, 0.1)'; this.style.borderColor='rgba(255, 255, 255, 0.3)'">
                    <div style="
                        width: 20px; 
                        height: 16px; 
                        background: white; 
                        margin-right: 12px;
                        mask: url(./img/post.png) no-repeat center;
                        -webkit-mask: url(./img/post.png) no-repeat center;
                        mask-size: contain;
                        -webkit-mask-size: contain;
                    "></div>
                    <p style="margin: 0;">Скидки</p>
                </div>
            </div>
        `;
        
        document.body.appendChild(mobileMenu);
        
        // Анимация появления
        setTimeout(() => {
            mobileMenu.style.opacity = '1';
        }, 10);
        
        // Блокируем скролл
        document.body.style.overflow = 'hidden';
    }
}

function closeModal_burger() {
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenu) {
        mobileMenu.style.opacity = '0';
        setTimeout(() => {
            if (mobileMenu.parentNode) {
                mobileMenu.parentNode.removeChild(mobileMenu);
            }
            document.body.style.overflow = '';
        }, 300);
    }
}


document.addEventListener('DOMContentLoaded', () => {
    const burger = document.querySelector('.burger');
    if (burger) {
        burger.addEventListener('click', openModal_burger);
    }
});

document.addEventListener('click', (e) => {
    if (e.target.id === 'mobile-menu') {
        closeModal_burger();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.getElementById('mobile-menu')) {
        closeModal_burger();
    }
});

const style = document.createElement('style');
style.textContent = `
    /* На мобилке показываем бургер */
    @media (max-width: 768px) {
        .burger {
            display: block !important;
        }
        
        .nav {
            margin: 0 auto;
            display: flex !important;
            justify-content: space-between !important;
            align-items: center !important;
            padding: 20px !important;
            width: 100% !important;
            box-sizing: border-box !important;
        }
        
        .logo {
            order: 1;
        }
        
        .burger {
            order: 3;
            position: relative !important;
            top: auto !important;
            right: auto !important;
            margin: 0 !important;
        }
        nav {
        margin: 0 auto;
        height: 217px;
        width: 256px;
        }
    }
    
    /* На десктопе скрываем бургер */
    @media (min-width: 769px) {
        .burger {
            display: none !important;
        }
        
        #mobile-menu {
            display: none !important;
        }
    }
`;
document.head.appendChild(style);



document.addEventListener('DOMContentLoaded', function() {

    document.querySelectorAll('.where, .date1, .dates, .h-count').forEach(el => {
        el.style.cursor = 'pointer';
        el.addEventListener('click', function() {
            const text = this.querySelector('p')?.textContent || 'Элемент';
            prompt(`${text}`);
        });
    });
});

/*  slider  */

let currentSlide = 0;
const slides = document.querySelectorAll('.feed');
const reviewsContainer = document.querySelector('.reviews');


function initSlider() {
    if (slides.length === 0) return;
    

    const style = document.createElement('style');
    style.textContent = `
        .reviews {
            position: relative;
            width: 100%;
            display: flex;
            gap: 20px;
        }
        
        .feed {
            transition: all 0.5s ease;
            flex-shrink: 0;
        }
        
        .feed.blurred {
            filter: blur(3px);
            opacity: 0.6;
        }
        

        .slider-nav {
            display: none;
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background: #5300d9;
            color: white;
            border: none;
            font-size: 20px;
            cursor: pointer;
            z-index: 10;
            justify-content: center;
            align-items: center;
        }
        
        .slider-nav:hover {
            background: #3b00a0;
        }
        
        .slider-prev {
            left: -50px;
        }
        
        .slider-next {
            right: -50px;
        }
        
        /* Мобильная версия */
        @media (max-width: 768px) {
            .reviews {
                overflow-x: auto;
                scroll-snap-type: x mandatory;
                scrollbar-width: none;
                padding-bottom: 10px;
                padding: 0 20px;
            }
            
            .reviews::-webkit-scrollbar {
                display: none;
            }
            
            .feed {
                scroll-snap-align: center;
                width: calc(100vw - 40px);
                flex: 0 0 auto;
                margin-right: 16px;
            }
            
            .feed:last-child {
                margin-right: 0;
            }
            
            .feed.blurred {
                filter: blur(2px);
                opacity: 0.7;
            }
            
            /* Скрываем кнопки на мобилке */
            .slider-nav {
                display: none !important;
            }
        }
        
        /* Десктопная версия */
        @media (min-width: 769px) {
            .reviews {
                justify-content: center;
                overflow: visible;
            }
            
            .feed {
                width: 295px;
            }
            
            /* Показываем кнопки на десктопе */
            .slider-nav {
                display: flex;
            }
        }
    `;
    document.head.appendChild(style);
    
    setupDots();
}


function updateSlider() {
    if (!slides.length) return;
    
    if (window.innerWidth <= 768) {

        slides.forEach((slide, index) => {
            slide.classList.toggle('blurred', index !== currentSlide);
        });
        
        if (slides[currentSlide]) {
            slides[currentSlide].scrollIntoView({
                behavior: 'smooth',
                block: 'nearest',
                inline: 'center'
            });
        }
    } else {
        const visibleSlides = 4;
        const totalSlides = slides.length;
        
        slides.forEach((slide, index) => {
            if (index >= currentSlide && index < currentSlide + visibleSlides) {
                slide.classList.remove('blurred');
                slide.style.display = 'block';
            } else {
                slide.classList.add('blurred');
                slide.style.display = 'none';
            }
        });
        
        const prevBtn = document.querySelector('.slider-prev');
        const nextBtn = document.querySelector('.slider-next');
        
        if (prevBtn) prevBtn.style.opacity = currentSlide === 0 ? '0.5' : '1';
        if (nextBtn) nextBtn.style.opacity = currentSlide + visibleSlides >= totalSlides ? '0.5' : '1';
    }
    
    updateDots();
}

function setupDots() {
    const dotsContainer = document.querySelector('.dots');
    if (!dotsContainer) return;
    
    dotsContainer.innerHTML = '';
    
    const totalDots = window.innerWidth <= 768 ? slides.length : Math.ceil(slides.length / 4);
    
    for (let i = 0; i < totalDots; i++) {
        const dot = document.createElement('div');
        dot.className = i === 0 ? 'active' : 'silent';
        dot.onclick = () => {
            if (window.innerWidth <= 768) {
                goToSlide(i);
            } else {
                goToSlide(i * 4);
            }
        };
        dotsContainer.appendChild(dot);
    }
}

function updateDots() {
    const dots = document.querySelectorAll('.dots div');
    if (!dots.length) return;
    
    let activeDotIndex;
    if (window.innerWidth <= 768) {
        activeDotIndex = currentSlide;
    } else {
        activeDotIndex = Math.floor(currentSlide / 4);
    }
    
    dots.forEach((dot, index) => {
        dot.className = index === activeDotIndex ? 'active' : 'silent';
    });
}

function goToSlide(slideIndex) {
    const totalSlides = slides.length;
    
    if (window.innerWidth <= 768) {
        currentSlide = slideIndex >= totalSlides ? 0 : 
                      slideIndex < 0 ? totalSlides - 1 : slideIndex;
    } else {
        const maxSlide = Math.max(0, totalSlides - 4);
        currentSlide = Math.max(0, Math.min(slideIndex, maxSlide));
    }
    
    updateSlider();
}

function nextSlide() {
    if (window.innerWidth <= 768) {
        goToSlide(currentSlide + 1);
    } else {
        goToSlide(currentSlide + 4);
    }
}

function prevSlide() {
    if (window.innerWidth <= 768) {
        goToSlide(currentSlide - 1);
    } else {
        goToSlide(currentSlide - 4);
    }
}

document.addEventListener('DOMContentLoaded', function() {
    initSlider();
    
    window.addEventListener('resize', function() {
        currentSlide = 0;
        initSlider();
    });
});


/* footer spiski */
// Выпадающие списки в футере на мобилке с использованием существующей картинки arrs
function initFooterAccordions() {
    // Находим все блоки футера
    const footerBlocks = document.querySelectorAll('.footer > div');
    
    // Добавляем стили для аккордеона
    const style = document.createElement('style');
    style.textContent = `
        @media (max-width: 768px) {
            /* Стили для футера на мобилке */
            .footer {
                padding: 0 !important;
                gap: 0 !important;
            }
            
            .footer > div {
                width: 100% !important;
                margin-bottom: 0 !important;
                border-bottom: 1px solid rgba(82, 0, 217, 0.2);
            }
            
            .footer h6 {
                display: flex !important;
                justify-content: space-between !important;
                align-items: center !important;
                padding: 20px !important;
                margin: 0 !important;
                cursor: pointer !important;
                font-size: 16px !important;
                font-weight: 600 !important;
                color: black;
            }
            
            /* Используем существующую картинку arrs */
            .footer h6 .arrs {
                display: block !important;
                width: 16px !important;
                height: 16px !important;
                background: url(./img/arr-blue.png) no-repeat center !important;
                background-size: contain !important;
                transition: transform 0.3s ease !important;
                transform: rotate(0deg) !important;
            }
            
            .footer h6.active .arrs {
                transform: rotate(180deg) !important;
            }
            
            /* Скрываем все параграфы по умолчанию */
            .footer p {
                display: none !important;
                padding: 15px 20px !important;
                margin: 0 !important;
                font-size: 14px !important;
                color: #666 !important;
                cursor: pointer !important;
                transition: background 0.2s;
            }
            
            .footer p:hover {
                background: rgba(82, 0, 217, 0.05) !important;
            }
            
            /* Показываем параграфы когда блок активен */
            .footer > div.active p {
                display: block !important;
                animation: fadeIn 0.3s ease;
            }
            
            @keyframes fadeIn {
                from { opacity: 0; transform: translateY(-10px); }
                to { opacity: 1; transform: translateY(0); }
            }
            
            /* Исключение для контактов и соцсетей */
            .contact {
                border-bottom: none !important;
            }
            
            .contact h6 {
                pointer-events: none !important;
                cursor: default !important;
            }
            
            .contact h6 .arrs {
                display: none !important;
            }
            
            .socials {
                display: flex !important;
                flex-direction: column !important;
                align-items: center !important;
                padding: 20px !important;
                border-radius: 8px;
                margin: 20px !important;
                width: calc(100% - 40px) !important;
            }
            
            .linelogos1, .linelogos2 {
                justify-content: center !important;
                gap: 20px !important;
                width: 100% !important;
                margin: 10px 0 !important;
            }
            
            /* Блок с контактами всегда открыт */
            .contact.active p {
                display: none !important; /* Прячем обычные p в контактах */
            }
        }
        
        @media (min-width: 769px) {
            /* На десктопе возвращаем обычный вид */
            .footer h6 .arrs {
                display: none !important;
            }
            
            .footer p {
                display: block !important;
            }
            
            .footer > div {
                height: auto !important;
            }
        }
    `;
    document.head.appendChild(style);
    
    function setupAccordion() {
        if (window.innerWidth <= 768) {

            footerBlocks.forEach((block, index) => {
                const h6 = block.querySelector('h6');
                if (h6) {
                    if (!h6.querySelector('.arrs')) {
                        const arrow = document.createElement('div');
                        arrow.className = 'arrs';
                        h6.appendChild(arrow);
                    }

                    h6.replaceWith(h6.cloneNode(true));
                    const newH6 = block.querySelector('h6');

                    newH6.addEventListener('click', function(e) {
                        if (window.innerWidth <= 768) {
                            e.preventDefault();
                            e.stopPropagation();
                            
                            if (block.classList.contains('contact')) return;
                            
                            footerBlocks.forEach(otherBlock => {
                                if (otherBlock !== block && !otherBlock.classList.contains('contact')) {
                                    otherBlock.classList.remove('active');
                                    const otherH6 = otherBlock.querySelector('h6');
                                    if (otherH6) otherH6.classList.remove('active');
                                }
                            });

                            const wasActive = block.classList.contains('active');
                            block.classList.toggle('active');
                            newH6.classList.toggle('active');
                            
                            if (!wasActive && block.classList.contains('active')) {
                                footerBlocks.forEach(otherBlock => {
                                    if (otherBlock !== block && !otherBlock.classList.contains('contact')) {
                                        otherBlock.classList.remove('active');
                                        const otherH6 = otherBlock.querySelector('h6');
                                        if (otherH6) otherH6.classList.remove('active');
                                    }
                                });
                            }
                        }
                    });
                    

                    if (!block.classList.contains('contact')) {
                        block.classList.remove('active');
                        newH6.classList.remove('active');
                    }
                }
            });
        } else {
            footerBlocks.forEach(block => {
                block.classList.add('active');
                const h6 = block.querySelector('h6');
                if (h6) h6.classList.remove('active');
            });
        }
    }

    setupAccordion();
    
    window.addEventListener('resize', function() {
        setupAccordion();
    });
}

document.addEventListener('DOMContentLoaded', function() {
    initFooterAccordions();

    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
            const footer = document.querySelector('.footer');
            if (footer && !footer.contains(e.target)) {
                document.querySelectorAll('.footer > div.active').forEach(block => {
                    if (!block.classList.contains('contact')) {
                        block.classList.remove('active');
                        const h6 = block.querySelector('h6');
                        if (h6) h6.classList.remove('active');
                    }
                });
            }
        }
    });
});