let currentPage = 1;
const pageSize = 12;
let filteredProducts = [];
let currentView = 'grid';
let currentSort = 'default';
let filters = {
    category: '',
    minPrice: undefined,
    maxPrice: undefined,
    brand: ''
};

document.addEventListener('DOMContentLoaded', function() {
    initFilters();
    initBrands();
    loadProducts();
    initEventListeners();
});

function initFilters() {
    const keyword = URLHelper.getParam('keyword');
    const category = URLHelper.getParam('category');
    
    const breadcrumbCurrent = document.getElementById('breadcrumb-current');
    
    if (keyword) {
        filters.keyword = keyword;
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = `搜索: ${keyword}`;
        document.getElementById('search-input').value = keyword;
    } else if (category) {
        filters.category = category;
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = category;
        
        const categoryOptions = document.querySelectorAll('#filter-category .option');
        categoryOptions.forEach(option => {
            if (option.dataset.value === category) {
                option.classList.add('active');
            } else {
                option.classList.remove('active');
            }
        });
    }
}

function initBrands() {
    const brandContainer = document.getElementById('filter-brand');
    if (!brandContainer) return;
    
    const brands = ProductHelper.getBrands();
    const brandOptions = brands.slice(0, 8).map(brand => 
        `<span class="option" data-value="${brand}">${brand}</span>`
    ).join('');
    
    const allOption = brandContainer.querySelector('.option');
    brandContainer.innerHTML = '';
    brandContainer.appendChild(allOption);
    brandContainer.insertAdjacentHTML('beforeend', brandOptions);
}

function loadProducts() {
    let products = [...window.products];
    
    if (filters.keyword) {
        products = ProductHelper.searchProducts(filters.keyword);
    }
    
    if (filters.category) {
        products = ProductHelper.getProductsByCategory(filters.category);
    }
    
    if (filters.brand) {
        products = ProductHelper.filterByBrand(products, filters.brand);
    }
    
    if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
        products = ProductHelper.filterByPrice(products, filters.minPrice, filters.maxPrice);
    }
    
    products = ProductHelper.sortProducts(products, currentSort);
    
    filteredProducts = products;
    
    renderProducts();
    renderPagination();
}

function renderProducts() {
    const container = document.getElementById('product-list');
    if (!container) return;
    
    const start = (currentPage - 1) * pageSize;
    const end = start + pageSize;
    const pageProducts = filteredProducts.slice(start, end);
    
    const listContainer = document.createElement('div');
    listContainer.className = 'product-grid';
    
    if (currentView === 'grid') {
        listContainer.innerHTML = pageProducts.map(product => `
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
    } else {
        listContainer.innerHTML = pageProducts.map(product => `
            <div class="product-card">
                <a href="detail.html?id=${product.id}">
                    <img src="${product.images[0]}" alt="${product.name}">
                </a>
                <div class="product-info">
                    <a href="detail.html?id=${product.id}" class="product-name">${product.name}</a>
                    <div class="product-summary">${product.summary}</div>
                    <div class="product-sales">销量 ${formatSales(product.sales)} 件</div>
                    <div class="product-price-info">
                        <span class="product-price">${formatPrice(product.price)}</span>
                        <span class="original-price">${formatPrice(product.originalPrice)}</span>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    container.innerHTML = '';
    container.appendChild(listContainer);
}

function renderPagination() {
    const container = document.getElementById('pagination');
    if (!container) return;
    
    const totalPages = Math.ceil(filteredProducts.length / pageSize);
    
    if (totalPages <= 1) {
        container.innerHTML = '';
        return;
    }
    
    let paginationHtml = '';
    
    paginationHtml += `<button class="page-btn" ${currentPage === 1 ? 'disabled' : ''} data-page="prev">上一页</button>`;
    
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage + 1 < maxVisiblePages) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }
    
    if (startPage > 1) {
        paginationHtml += `<button class="page-btn" data-page="1">1</button>`;
        if (startPage > 2) {
            paginationHtml += `<span class="page-dots">...</span>`;
        }
    }
    
    for (let i = startPage; i <= endPage; i++) {
        paginationHtml += `<button class="page-btn ${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
    }
    
    if (endPage < totalPages) {
        if (endPage < totalPages - 1) {
            paginationHtml += `<span class="page-dots">...</span>`;
        }
        paginationHtml += `<button class="page-btn" data-page="${totalPages}">${totalPages}</button>`;
    }
    
    paginationHtml += `<button class="page-btn" ${currentPage === totalPages ? 'disabled' : ''} data-page="next">下一页</button>`;
    
    container.innerHTML = paginationHtml;
}

function initEventListeners() {
    const categoryOptions = document.querySelectorAll('#filter-category .option');
    categoryOptions.forEach(option => {
        option.addEventListener('click', function() {
            categoryOptions.forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
            filters.category = this.dataset.value;
            currentPage = 1;
            loadProducts();
        });
    });
    
    const priceOptions = document.querySelectorAll('#filter-price .option');
    priceOptions.forEach(option => {
        option.addEventListener('click', function() {
            priceOptions.forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
            filters.minPrice = this.dataset.min ? parseInt(this.dataset.min) : undefined;
            filters.maxPrice = this.dataset.max ? parseInt(this.dataset.max) : undefined;
            currentPage = 1;
            loadProducts();
        });
    });
    
    document.getElementById('filter-brand').addEventListener('click', function(e) {
        if (e.target.classList.contains('option')) {
            const brandOptions = this.querySelectorAll('.option');
            brandOptions.forEach(opt => opt.classList.remove('active'));
            e.target.classList.add('active');
            filters.brand = e.target.dataset.value;
            currentPage = 1;
            loadProducts();
        }
    });
    
    const sortItems = document.querySelectorAll('.sort-item');
    sortItems.forEach(item => {
        item.addEventListener('click', function() {
            sortItems.forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
            currentSort = this.dataset.sort;
            currentPage = 1;
            loadProducts();
        });
    });
    
    const viewIcons = document.querySelectorAll('.view-icon');
    viewIcons.forEach(icon => {
        icon.addEventListener('click', function() {
            viewIcons.forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
            currentView = this.dataset.view;
            const container = document.getElementById('product-list');
            container.className = `product-list-container ${currentView}-view`;
            renderProducts();
        });
    });
    
    document.getElementById('pagination').addEventListener('click', function(e) {
        if (e.target.classList.contains('page-btn') && !e.target.disabled) {
            const page = e.target.dataset.page;
            const totalPages = Math.ceil(filteredProducts.length / pageSize);
            
            if (page === 'prev') {
                currentPage = Math.max(1, currentPage - 1);
            } else if (page === 'next') {
                currentPage = Math.min(totalPages, currentPage + 1);
            } else {
                currentPage = parseInt(page);
            }
            
            renderProducts();
            renderPagination();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
}
