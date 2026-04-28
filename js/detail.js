let currentProduct = null;
let selectedColor = '';
let selectedSize = '';
let currentImageIndex = 0;

document.addEventListener('DOMContentLoaded', function() {
    loadProduct();
    initEventListeners();
});

function loadProduct() {
    const productId = URLHelper.getParam('id');
    if (!productId) {
        window.location.href = 'list.html';
        return;
    }
    
    currentProduct = ProductHelper.getProductById(productId);
    if (!currentProduct) {
        window.location.href = 'list.html';
        return;
    }
    
    renderProduct();
}

function renderProduct() {
    if (!currentProduct) return;
    
    document.getElementById('breadcrumb-category').textContent = currentProduct.category;
    document.getElementById('breadcrumb-category').href = `list.html?category=${encodeURIComponent(currentProduct.category)}`;
    document.getElementById('breadcrumb-product').textContent = currentProduct.name;
    
    document.getElementById('product-title').textContent = currentProduct.name;
    document.getElementById('product-summary').textContent = currentProduct.summary;
    document.getElementById('original-price').textContent = formatPrice(currentProduct.originalPrice);
    document.getElementById('current-price').textContent = formatPrice(currentProduct.price);
    document.getElementById('product-sales').textContent = formatSales(currentProduct.sales);
    document.getElementById('product-reviews').textContent = currentProduct.reviews;
    
    renderImages();
    
    renderSpecs();
    
    document.getElementById('product-description').textContent = currentProduct.description;
    
    if (currentProduct.images.length > 1) {
        document.getElementById('detail-image').src = currentProduct.images[1];
    }
    
    document.getElementById('spec-brand').textContent = currentProduct.specs.brand;
    document.getElementById('spec-origin').textContent = currentProduct.specs.origin;
    document.getElementById('spec-expiry').textContent = currentProduct.specs.expiry;
    document.getElementById('spec-weight').textContent = currentProduct.specs.weight;
    document.getElementById('spec-package').textContent = currentProduct.specs.package;
    
    renderReviews();
}

function renderImages() {
    const thumbnailList = document.getElementById('thumbnail-list');
    const mainImage = document.getElementById('main-image');
    
    thumbnailList.innerHTML = currentProduct.images.map((img, index) => `
        <div class="thumbnail-item ${index === 0 ? 'active' : ''}" data-index="${index}">
            <img src="${img}" alt="">
        </div>
    `).join('');
    
    mainImage.src = currentProduct.images[0];
}

function renderSpecs() {
    const colorSection = document.getElementById('color-section');
    const colorOptions = document.getElementById('color-options');
    
    if (currentProduct.colors && currentProduct.colors.length > 0) {
        colorSection.style.display = 'block';
        colorOptions.innerHTML = currentProduct.colors.map((color, index) => `
            <span class="spec-option ${index === 0 ? 'selected' : ''}" data-color="${color}">${color}</span>
        `).join('');
        selectedColor = currentProduct.colors[0];
    } else {
        colorSection.style.display = 'none';
    }
    
    const sizeSection = document.getElementById('size-section');
    const sizeOptions = document.getElementById('size-options');
    
    if (currentProduct.sizes && currentProduct.sizes.length > 0) {
        sizeSection.style.display = 'block';
        sizeOptions.innerHTML = currentProduct.sizes.map((size, index) => `
            <span class="spec-option ${index === 0 ? 'selected' : ''}" data-size="${size}">${size}</span>
        `).join('');
        selectedSize = currentProduct.sizes[0];
    } else {
        sizeSection.style.display = 'none';
    }
}

function renderReviews() {
    const reviewsList = document.getElementById('reviews-list');
    const productReviews = reviews.filter(r => r.productId === currentProduct.id);
    
    if (productReviews.length === 0) {
        reviewsList.innerHTML = '<p class="no-reviews">暂无评价</p>';
        return;
    }
    
    reviewsList.innerHTML = productReviews.map(review => `
        <div class="review-item">
            <div class="review-header">
                <span class="review-avatar">${review.avatar}</span>
                <span class="review-user">${review.user}</span>
                <span class="review-rating">${generateStars(review.rating)}</span>
                <span class="review-date">${review.date}</span>
            </div>
            <div class="review-content">${review.content}</div>
        </div>
    `).join('');
}

function initEventListeners() {
    document.getElementById('thumbnail-list').addEventListener('click', function(e) {
        const thumbnail = e.target.closest('.thumbnail-item');
        if (thumbnail) {
            const index = parseInt(thumbnail.dataset.index);
            currentImageIndex = index;
            
            document.querySelectorAll('.thumbnail-item').forEach(item => {
                item.classList.remove('active');
            });
            thumbnail.classList.add('active');
            
            document.getElementById('main-image').src = currentProduct.images[index];
        }
    });
    
    document.getElementById('color-options').addEventListener('click', function(e) {
        if (e.target.classList.contains('spec-option')) {
            document.querySelectorAll('#color-options .spec-option').forEach(opt => {
                opt.classList.remove('selected');
            });
            e.target.classList.add('selected');
            selectedColor = e.target.dataset.color;
        }
    });
    
    document.getElementById('size-options').addEventListener('click', function(e) {
        if (e.target.classList.contains('spec-option')) {
            document.querySelectorAll('#size-options .spec-option').forEach(opt => {
                opt.classList.remove('selected');
            });
            e.target.classList.add('selected');
            selectedSize = e.target.dataset.size;
        }
    });
    
    const quantityInput = document.getElementById('quantity-input');
    const minusBtn = document.getElementById('quantity-minus');
    const plusBtn = document.getElementById('quantity-plus');
    
    minusBtn.addEventListener('click', function() {
        let quantity = parseInt(quantityInput.value);
        if (quantity > 1) {
            quantity--;
            quantityInput.value = quantity;
            updateQuantityButtons();
        }
    });
    
    plusBtn.addEventListener('click', function() {
        let quantity = parseInt(quantityInput.value);
        if (quantity < 99) {
            quantity++;
            quantityInput.value = quantity;
            updateQuantityButtons();
        }
    });
    
    quantityInput.addEventListener('change', function() {
        let quantity = parseInt(this.value);
        if (isNaN(quantity) || quantity < 1) quantity = 1;
        if (quantity > 99) quantity = 99;
        this.value = quantity;
        updateQuantityButtons();
    });
    
    function updateQuantityButtons() {
        const quantity = parseInt(quantityInput.value);
        minusBtn.disabled = quantity <= 1;
        plusBtn.disabled = quantity >= 99;
    }
    
    document.getElementById('btn-add-cart').addEventListener('click', function() {
        const quantity = parseInt(document.getElementById('quantity-input').value);
        
        Cart.addItem(currentProduct, quantity, selectedColor, selectedSize);
        Toast.show('已加入购物车');
    });
    
    document.getElementById('btn-buy').addEventListener('click', function() {
        const quantity = parseInt(document.getElementById('quantity-input').value);
        
        Cart.addItem(currentProduct, quantity, selectedColor, selectedSize);
        window.location.href = 'cart.html';
    });
    
    document.querySelectorAll('.tab-item').forEach(tab => {
        tab.addEventListener('click', function() {
            const tabName = this.dataset.tab;
            
            document.querySelectorAll('.tab-item').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            document.querySelectorAll('.tab-panel').forEach(panel => panel.classList.remove('active'));
            document.getElementById(`tab-${tabName}`).classList.add('active');
        });
    });
}
