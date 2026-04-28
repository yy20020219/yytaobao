document.addEventListener('DOMContentLoaded', function() {
    initCarousel();
    initFlashSale();
    initRecommendProducts();
    initCountdown();
});

function initCarousel() {
    const carousel = document.getElementById('carousel');
    if (!carousel) return;
    
    const items = carousel.querySelectorAll('.carousel-item');
    const indicators = carousel.querySelectorAll('.carousel-indicators span');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    
    let currentIndex = 0;
    let autoPlayInterval;
    let isPaused = false;
    
    function showSlide(index) {
        if (index >= items.length) index = 0;
        if (index < 0) index = items.length - 1;
        
        items.forEach((item, i) => {
            item.classList.toggle('active', i === index);
        });
        
        indicators.forEach((indicator, i) => {
            indicator.classList.toggle('active', i === index);
        });
        
        currentIndex = index;
    }
    
    function nextSlide() {
        showSlide(currentIndex + 1);
    }
    
    function prevSlide() {
        showSlide(currentIndex - 1);
    }
    
    function startAutoPlay() {
        autoPlayInterval = setInterval(() => {
            if (!isPaused) {
                nextSlide();
            }
        }, 3000);
    }
    
    function stopAutoPlay() {
        if (autoPlayInterval) {
            clearInterval(autoPlayInterval);
        }
    }
    
    prevBtn.addEventListener('click', () => {
        prevSlide();
    });
    
    nextBtn.addEventListener('click', () => {
        nextSlide();
    });
    
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            showSlide(index);
        });
    });
    
    carousel.addEventListener('mouseenter', () => {
        isPaused = true;
    });
    
    carousel.addEventListener('mouseleave', () => {
        isPaused = false;
    });
    
    startAutoPlay();
}

function initFlashSale() {
    const container = document.getElementById('flash-items');
    if (!container) return;
    
    const flashProducts = ProductHelper.getFlashSaleProducts();
    
    container.innerHTML = flashProducts.map(product => `
        <div class="flash-item">
            <a href="detail.html?id=${product.id}">
                <img src="${product.images[0]}" alt="${product.name}">
            </a>
            <div class="flash-item-info">
                <a href="detail.html?id=${product.id}" class="product-name">${product.name}</a>
                <div class="price-info">
                    <span class="price">${formatPrice(product.price)}</span>
                    <span class="original-price">${formatPrice(product.originalPrice)}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function initRecommendProducts() {
    const container = document.getElementById('recommend-products');
    if (!container) return;
    
    const recommendProducts = ProductHelper.getRandomProducts(12);
    
    container.innerHTML = recommendProducts.map(product => `
        <div class="product-card">
            <a href="detail.html?id=${product.id}">
                <img src="${product.images[0]}" alt="${product.name}">
            </a>
            <a href="detail.html?id=${product.id}" class="product-name">${product.name}</a>
            <div class="product-price-info">
                <span class="product-price">${formatPrice(product.price)}</span>
                <span class="original-price">${formatPrice(product.originalPrice)}</span>
            </div>
            <div class="product-sales">销量 ${formatSales(product.sales)} 件</div>
        </div>
    `).join('');
}

function initCountdown() {
    const hoursEl = document.getElementById('countdown-hours');
    const minutesEl = document.getElementById('countdown-minutes');
    const secondsEl = document.getElementById('countdown-seconds');
    
    if (!hoursEl || !minutesEl || !secondsEl) return;
    
    let totalSeconds = 2 * 60 * 60;
    
    function updateCountdown() {
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;
        
        hoursEl.textContent = String(hours).padStart(2, '0');
        minutesEl.textContent = String(minutes).padStart(2, '0');
        secondsEl.textContent = String(seconds).padStart(2, '0');
        
        if (totalSeconds > 0) {
            totalSeconds--;
        } else {
            totalSeconds = 2 * 60 * 60;
        }
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
}
