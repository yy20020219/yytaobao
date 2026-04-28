document.addEventListener('DOMContentLoaded', function() {
    initTabs();
    initLoginForm();
    initRegisterForm();
});

function initTabs() {
    const tabs = document.querySelectorAll('.login-tab');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const type = this.dataset.type;
            
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            if (type === 'login') {
                loginForm.style.display = 'block';
                registerForm.style.display = 'none';
            } else {
                loginForm.style.display = 'none';
                registerForm.style.display = 'block';
            }
        });
    });
    
    document.getElementById('go-register').addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector('.login-tab[data-type="register"]').click();
    });
    
    document.getElementById('go-login').addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector('.login-tab[data-type="login"]').click();
    });
}

function initLoginForm() {
    const loginForm = document.getElementById('login-form');
    const usernameInput = document.getElementById('login-username');
    const passwordInput = document.getElementById('login-password');
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();
        
        let hasError = false;
        
        if (!username) {
            showError(usernameInput, '用户名/手机号不能为空');
            hasError = true;
        } else {
            hideError(usernameInput);
        }
        
        if (!password) {
            showError(passwordInput, '密码不能为空');
            hasError = true;
        } else if (password.length < 6) {
            showError(passwordInput, '密码至少6位');
            hasError = true;
        } else {
            hideError(passwordInput);
        }
        
        if (hasError) return;
        
        const rememberMe = document.getElementById('remember-me').checked;
        
        if (rememberMe) {
            localStorage.setItem('yytaobao_user', JSON.stringify({
                username: username,
                remember: true
            }));
        } else {
            localStorage.removeItem('yytaobao_user');
        }
        
        Toast.show('登录成功！');
        
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    });
    
    const savedUser = localStorage.getItem('yytaobao_user');
    if (savedUser) {
        try {
            const user = JSON.parse(savedUser);
            if (user.remember) {
                usernameInput.value = user.username;
                document.getElementById('remember-me').checked = true;
            }
        } catch (e) {
            console.error('Failed to parse saved user:', e);
        }
    }
}

function initRegisterForm() {
    const registerForm = document.getElementById('register-form');
    const usernameInput = document.getElementById('register-username');
    const phoneInput = document.getElementById('register-phone');
    const passwordInput = document.getElementById('register-password');
    const confirmInput = document.getElementById('register-confirm');
    
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = usernameInput.value.trim();
        const phone = phoneInput.value.trim();
        const password = passwordInput.value.trim();
        const confirm = confirmInput.value.trim();
        
        let hasError = false;
        
        if (!username) {
            showError(usernameInput, '用户名不能为空');
            hasError = true;
        } else if (username.length < 2) {
            showError(usernameInput, '用户名至少2个字符');
            hasError = true;
        } else {
            hideError(usernameInput);
        }
        
        if (!phone) {
            showError(phoneInput, '手机号不能为空');
            hasError = true;
        } else if (!/^1[3-9]\d{9}$/.test(phone)) {
            showError(phoneInput, '请输入正确的手机号');
            hasError = true;
        } else {
            hideError(phoneInput);
        }
        
        if (!password) {
            showError(passwordInput, '密码不能为空');
            hasError = true;
        } else if (password.length < 6) {
            showError(passwordInput, '密码至少6位');
            hasError = true;
        } else {
            hideError(passwordInput);
        }
        
        if (!confirm) {
            showError(confirmInput, '请确认密码');
            hasError = true;
        } else if (confirm !== password) {
            showError(confirmInput, '两次密码不一致');
            hasError = true;
        } else {
            hideError(confirmInput);
        }
        
        if (hasError) return;
        
        Toast.show('注册成功！请登录');
        
        setTimeout(() => {
            document.querySelector('.login-tab[data-type="login"]').click();
            document.getElementById('login-username').value = username;
        }, 1000);
    });
}

function showError(input, message) {
    const formGroup = input.closest('.form-group');
    formGroup.classList.add('has-error');
    
    let errorEl = formGroup.querySelector('.error-message');
    if (!errorEl) {
        errorEl = document.createElement('div');
        errorEl.className = 'error-message';
        formGroup.appendChild(errorEl);
    }
    errorEl.textContent = message;
}

function hideError(input) {
    const formGroup = input.closest('.form-group');
    formGroup.classList.remove('has-error');
    
    const errorEl = formGroup.querySelector('.error-message');
    if (errorEl) {
        errorEl.remove();
    }
}
