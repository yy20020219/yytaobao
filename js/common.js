const UserManager = {
    STORAGE_KEY: 'yytaobao_users',
    
    getUsers() {
        const users = localStorage.getItem(this.STORAGE_KEY);
        return users ? JSON.parse(users) : {};
    },
    
    saveUsers(users) {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(users));
    },
    
    register(username, phone, password) {
        const users = this.getUsers();
        
        if (users[username]) {
            return { success: false, message: '该用户名已被注册' };
        }
        
        for (const user of Object.values(users)) {
            if (user.phone === phone) {
                return { success: false, message: '该手机号已被注册' };
            }
        }
        
        users[username] = {
            username: username,
            phone: phone,
            password: password,
            createdAt: new Date().toISOString()
        };
        
        this.saveUsers(users);
        return { success: true, message: '注册成功' };
    },
    
    login(username, password) {
        const users = this.getUsers();
        
        if (Object.keys(users).length === 0) {
            return { success: false, message: '账号不存在，请先注册', needRegister: true };
        }
        
        const user = users[username];
        
        if (!user) {
            for (const u of Object.values(users)) {
                if (u.phone === username) {
                    if (u.password === password) {
                        return { success: true, user: u };
                    } else {
                        return { success: false, message: '密码错误' };
                    }
                }
            }
            return { success: false, message: '账号不存在，请先注册', needRegister: true };
        }
        
        if (user.password !== password) {
            return { success: false, message: '密码错误' };
        }
        
        return { success: true, user: user };
    },
    
    setCurrentUser(username, remember) {
        const userData = { username: username, remember: remember };
        localStorage.setItem('yytaobao_current_user', JSON.stringify(userData));
    },
    
    getCurrentUser() {
        const user = localStorage.getItem('yytaobao_current_user');
        return user ? JSON.parse(user) : null;
    },
    
    logout() {
        localStorage.removeItem('yytaobao_current_user');
    }
};

const Cart = {
    getCart() {
        const cart = localStorage.getItem('yytaobao_cart');
        return cart ? JSON.parse(cart) : [];
    },
    
    saveCart(cart) {
        localStorage.setItem('yytaobao_cart', JSON.stringify(cart));
    },
    
    addItem(product, quantity = 1, color = '', size = '') {
        const cart = this.getCart();
        const cartItemId = `${product.id}-${color}-${size}`;
        const existingItem = cart.find(item => item.cartItemId === cartItemId);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({
                cartItemId: cartItemId,
                id: product.id,
                name: product.name,
                price: product.price,
                originalPrice: product.originalPrice,
                image: product.images[0],
                quantity: quantity,
                color: color,
                size: size,
                selected: true
            });
        }
        
        this.saveCart(cart);
        this.updateCartCount();
        return true;
    },
    
    removeItem(cartItemId) {
        const cart = this.getCart();
        const index = cart.findIndex(item => item.cartItemId === cartItemId);
        if (index > -1) {
            cart.splice(index, 1);
            this.saveCart(cart);
            this.updateCartCount();
            return true;
        }
        return false;
    },
    
    updateQuantity(cartItemId, quantity) {
        const cart = this.getCart();
        const item = cart.find(item => item.cartItemId === cartItemId);
        if (item) {
            item.quantity = Math.max(1, Math.min(99, quantity));
            this.saveCart(cart);
            return true;
        }
        return false;
    },
    
    toggleSelect(cartItemId) {
        const cart = this.getCart();
        const item = cart.find(item => item.cartItemId === cartItemId);
        if (item) {
            item.selected = !item.selected;
            this.saveCart(cart);
            return true;
        }
        return false;
    },
    
    selectAll(selected) {
        const cart = this.getCart();
        cart.forEach(item => item.selected = selected);
        this.saveCart(cart);
    },
    
    getCartCount() {
        const cart = this.getCart();
        return cart.reduce((total, item) => total + item.quantity, 0);
    },
    
    getSelectedItems() {
        const cart = this.getCart();
        return cart.filter(item => item.selected);
    },
    
    getSelectedTotal() {
        const selected = this.getSelectedItems();
        return selected.reduce((total, item) => total + item.price * item.quantity, 0);
    },
    
    clearCart() {
        localStorage.removeItem('yytaobao_cart');
        this.updateCartCount();
    },
    
    updateCartCount() {
        const countEl = document.getElementById('cart-count');
        if (countEl) {
            countEl.textContent = this.getCartCount();
        }
    }
};

const Toast = {
    show(message, duration = 2000) {
        const toast = document.getElementById('toast');
        if (toast) {
            toast.textContent = message;
            toast.classList.add('show');
            setTimeout(() => {
                toast.classList.remove('show');
            }, duration);
        }
    }
};

const URLHelper = {
    getParam(name) {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get(name);
    },
    
    setParam(name, value) {
        const url = new URL(window.location);
        url.searchParams.set(name, value);
        window.history.pushState({}, '', url);
    },
    
    deleteParam(name) {
        const url = new URL(window.location);
        url.searchParams.delete(name);
        window.history.pushState({}, '', url);
    }
};

const ProductHelper = {
    getProductById(id) {
        return products.find(p => p.id === parseInt(id));
    },
    
    getProductsByCategory(category) {
        if (!category) return products;
        return products.filter(p => p.category === category);
    },
    
    searchProducts(keyword) {
        if (!keyword) return products;
        const lowerKeyword = keyword.toLowerCase();
        return products.filter(p => 
            p.name.toLowerCase().includes(lowerKeyword) ||
            p.category.toLowerCase().includes(lowerKeyword) ||
            p.brand.toLowerCase().includes(lowerKeyword) ||
            p.description.toLowerCase().includes(lowerKeyword)
        );
    },
    
    filterByPrice(products, minPrice, maxPrice) {
        return products.filter(p => {
            const price = p.price;
            if (minPrice !== undefined && price < minPrice) return false;
            if (maxPrice !== undefined && maxPrice !== '' && price > maxPrice) return false;
            return true;
        });
    },
    
    filterByBrand(products, brand) {
        if (!brand) return products;
        return products.filter(p => p.brand === brand);
    },
    
    sortProducts(products, sortType) {
        const sorted = [...products];
        switch (sortType) {
            case 'sales':
                sorted.sort((a, b) => b.sales - a.sales);
                break;
            case 'price-asc':
                sorted.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                sorted.sort((a, b) => b.price - a.price);
                break;
            default:
                break;
        }
        return sorted;
    },
    
    getBrands() {
        return [...new Set(products.map(p => p.brand))];
    },
    
    getRandomProducts(count = 8) {
        const shuffled = [...products].sort(() => Math.random() - 0.5);
        return shuffled.slice(0, count);
    },
    
    getFlashSaleProducts(count = 6) {
        return this.getRandomProducts(count);
    }
};

function formatPrice(price) {
    return '¥' + price.toFixed(2);
}

function formatSales(sales) {
    if (sales >= 10000) {
        return (sales / 10000).toFixed(1) + '万';
    }
    return sales.toString();
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    let stars = '★'.repeat(fullStars);
    if (halfStar) stars += '☆';
    return stars;
}

function updateUserNav() {
    const currentUser = UserManager.getCurrentUser();
    const loginLink = document.getElementById('login-link');
    const registerLink = document.getElementById('register-link');
    
    if (currentUser) {
        if (loginLink) {
            loginLink.innerHTML = `👤 ${currentUser.username}`;
            loginLink.href = '#';
            loginLink.onclick = null;
        }
        if (registerLink) {
            registerLink.textContent = '退出登录';
            registerLink.href = '#';
            registerLink.onclick = function(e) {
                e.preventDefault();
                if (confirm('确定要退出登录吗？')) {
                    UserManager.logout();
                    location.reload();
                }
            };
        }
    }
}

function initCommonElements() {
    Cart.updateCartCount();
    updateUserNav();
    
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    
    if (searchInput && searchBtn) {
        searchBtn.addEventListener('click', () => {
            const keyword = searchInput.value.trim();
            if (keyword) {
                window.location.href = `list.html?keyword=${encodeURIComponent(keyword)}`;
            }
        });
        
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                searchBtn.click();
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', initCommonElements);
