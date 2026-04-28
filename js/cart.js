document.addEventListener('DOMContentLoaded', function() {
    renderCart();
    initEventListeners();
});

function renderCart() {
    const cart = Cart.getCart();
    const emptyContainer = document.getElementById('cart-empty');
    const contentContainer = document.getElementById('cart-content');
    const footerContainer = document.getElementById('cart-footer');
    
    if (cart.length === 0) {
        emptyContainer.style.display = 'block';
        contentContainer.style.display = 'none';
        footerContainer.style.display = 'none';
        return;
    }
    
    emptyContainer.style.display = 'none';
    contentContainer.style.display = 'block';
    footerContainer.style.display = 'flex';
    
    renderCartItems(cart);
    updateTotals();
}

function renderCartItems(cart) {
    const itemsContainer = document.getElementById('cart-items');
    
    itemsContainer.innerHTML = cart.map(item => {
        const subtotal = item.price * item.quantity;
        const spec = [];
        if (item.color) spec.push(item.color);
        if (item.size) spec.push(item.size);
        const specText = spec.join(' / ');
        
        return `
            <div class="cart-item" data-cart-id="${item.cartItemId}">
                <div class="checkbox-col">
                    <input type="checkbox" class="checkbox item-checkbox" 
                        ${item.selected ? 'checked' : ''} 
                        data-cart-id="${item.cartItemId}">
                </div>
                <div class="product-info-col">
                    <a href="detail.html?id=${item.id}">
                        <img src="${item.image}" alt="${item.name}">
                    </a>
                    <div class="product-detail-info">
                        <a href="detail.html?id=${item.id}" class="product-name">${item.name}</a>
                        ${specText ? `<div class="product-spec">${specText}</div>` : ''}
                    </div>
                </div>
                <div class="price-col">
                    ${formatPrice(item.price)}
                </div>
                <div class="quantity-col">
                    <button class="quantity-btn minus" data-cart-id="${item.cartItemId}">-</button>
                    <input type="number" class="quantity-input" value="${item.quantity}" min="1" max="99"
                        data-cart-id="${item.cartItemId}">
                    <button class="quantity-btn plus" data-cart-id="${item.cartItemId}">+</button>
                </div>
                <div class="subtotal-col" data-cart-id="${item.cartItemId}">
                    ${formatPrice(subtotal)}
                </div>
                <div class="action-col">
                    <a href="#" class="delete-btn" data-cart-id="${item.cartItemId}">删除</a>
                </div>
            </div>
        `;
    }).join('');
}

function updateTotals() {
    const cart = Cart.getCart();
    const selectedItems = Cart.getSelectedItems();
    
    const selectedCount = selectedItems.reduce((total, item) => total + item.quantity, 0);
    const totalPrice = Cart.getSelectedTotal();
    
    document.getElementById('selected-count').textContent = selectedCount;
    document.getElementById('total-price').textContent = formatPrice(totalPrice);
    
    const allSelected = cart.length > 0 && cart.every(item => item.selected);
    
    const checkAllTop = document.getElementById('check-all');
    const checkAllBottom = document.getElementById('check-all-bottom');
    
    if (checkAllTop) checkAllTop.checked = allSelected;
    if (checkAllBottom) checkAllBottom.checked = allSelected;
}

function initEventListeners() {
    document.getElementById('check-all').addEventListener('change', function() {
        Cart.selectAll(this.checked);
        document.getElementById('check-all-bottom').checked = this.checked;
        updateItemCheckboxes(this.checked);
        updateTotals();
    });
    
    document.getElementById('check-all-bottom').addEventListener('change', function() {
        Cart.selectAll(this.checked);
        document.getElementById('check-all').checked = this.checked;
        updateItemCheckboxes(this.checked);
        updateTotals();
    });
    
    document.getElementById('cart-items').addEventListener('change', function(e) {
        if (e.target.classList.contains('item-checkbox')) {
            const cartItemId = e.target.dataset.cartId;
            Cart.toggleSelect(cartItemId);
            updateTotals();
        }
    });
    
    document.getElementById('cart-items').addEventListener('click', function(e) {
        const cartItemId = e.target.dataset.cartId;
        if (!cartItemId) return;
        
        if (e.target.classList.contains('minus')) {
            updateQuantity(cartItemId, -1);
        } else if (e.target.classList.contains('plus')) {
            updateQuantity(cartItemId, 1);
        } else if (e.target.classList.contains('delete-btn')) {
            e.preventDefault();
            deleteItem(cartItemId);
        }
    });
    
    document.getElementById('cart-items').addEventListener('change', function(e) {
        if (e.target.classList.contains('quantity-input')) {
            const cartItemId = e.target.dataset.cartId;
            const newQuantity = parseInt(e.target.value);
            
            if (!isNaN(newQuantity) && newQuantity >= 1 && newQuantity <= 99) {
                Cart.updateQuantity(cartItemId, newQuantity);
                updateSubtotal(cartItemId);
                updateTotals();
            } else {
                const cart = Cart.getCart();
                const item = cart.find(i => i.cartItemId === cartItemId);
                if (item) {
                    e.target.value = item.quantity;
                }
            }
        }
    });
    
    document.getElementById('clear-cart').addEventListener('click', function(e) {
        e.preventDefault();
        if (confirm('确定要清空购物车吗？')) {
            Cart.clearCart();
            renderCart();
        }
    });
    
    document.getElementById('btn-checkout').addEventListener('click', function() {
        const selectedItems = Cart.getSelectedItems();
        
        if (selectedItems.length === 0) {
            Toast.show('请至少选择一件商品');
            return;
        }
        
        Toast.show(`共 ${selectedItems.length} 件商品，合计 ${formatPrice(Cart.getSelectedTotal())}`);
    });
}

function updateQuantity(cartItemId, change) {
    const cart = Cart.getCart();
    const item = cart.find(i => i.cartItemId === cartItemId);
    
    if (!item) return;
    
    const newQuantity = item.quantity + change;
    if (newQuantity < 1 || newQuantity > 99) return;
    
    Cart.updateQuantity(cartItemId, newQuantity);
    
    const input = document.querySelector(`.quantity-input[data-cart-id="${cartItemId}"]`);
    if (input) input.value = newQuantity;
    
    updateSubtotal(cartItemId);
    updateTotals();
}

function updateSubtotal(cartItemId) {
    const cart = Cart.getCart();
    const item = cart.find(i => i.cartItemId === cartItemId);
    
    if (!item) return;
    
    const subtotal = item.price * item.quantity;
    const subtotalEl = document.querySelector(`.subtotal-col[data-cart-id="${cartItemId}"]`);
    
    if (subtotalEl) {
        subtotalEl.textContent = formatPrice(subtotal);
    }
}

function deleteItem(cartItemId) {
    if (confirm('确定要删除这件商品吗？')) {
        Cart.removeItem(cartItemId);
        renderCart();
    }
}

function updateItemCheckboxes(selected) {
    const checkboxes = document.querySelectorAll('.item-checkbox');
    checkboxes.forEach(checkbox => {
        checkbox.checked = selected;
    });
}
