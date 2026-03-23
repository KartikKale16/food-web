// ===========================
// FoodWeb - Main JS
// ===========================

document.addEventListener('DOMContentLoaded', () => {
    updateCartUI();
});

// ===== CART FUNCTIONS =====

function getCart() {
    return JSON.parse(localStorage.getItem('foodCart')) || [];
}

function saveCart(cart) {
    localStorage.setItem('foodCart', JSON.stringify(cart));
    updateCartUI();
}

function updateCartUI() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const countEl = document.getElementById('cart-count');
    if (countEl) {
        countEl.textContent = totalItems;
        countEl.style.background = totalItems > 0 ? 'var(--primary)' : 'transparent';
    }
}

function addToCart(id, name, price, image) {
    const cart = getCart();
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity += 1;
        showToast(`${name} quantity updated (${existing.quantity})`, 'success');
    } else {
        cart.push({ id, name, price, image, quantity: 1 });
        showToast(`${name} added to cart! 🛒`, 'success');
    }

    saveCart(cart);
}

function removeFromCart(id) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== id);
    saveCart(cart);
    showToast('Item removed from cart', 'info');
    if (typeof renderCart === 'function') renderCart();
}

function clearCart() {
    localStorage.removeItem('foodCart');
    updateCartUI();
    showToast('Cart cleared', 'info');
    if (typeof renderCart === 'function') renderCart();
}

// ===== TOAST NOTIFICATIONS =====

function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const icons = { success: '✅', error: '❌', info: 'ℹ️' };
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span>${icons[type] || '•'}</span><span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(10px)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}
