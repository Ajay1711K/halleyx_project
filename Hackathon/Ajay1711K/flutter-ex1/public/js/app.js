// Main frontend logic

const API_BASE = 'http://localhost:3000/api';

// Utility: Cart Management
function getCart() {
    const cart = localStorage.getItem('securepay_cart');
    return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
    localStorage.setItem('securepay_cart', JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const cart = getCart();
    const countEl = document.getElementById('cart-count');
    if (countEl) {
        countEl.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    }
}

function addToCart(product) {
    const cart = getCart();
    const existing = cart.find(item => item.product_id === product.product_id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    saveCart(cart);
    
    // Simple toast or alert
    alert(`${product.product_name} added to cart!`);
}

function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.product_id !== productId);
    saveCart(cart);
    // If on cart page, re-render
    if (window.renderCart) renderCart();
}

// Format Currency
function formatPrice(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(amount);
}

// Load Products on Homepage
async function loadProducts() {
    const container = document.getElementById('products-container');
    if (!container) return;

    try {
        const response = await fetch(`${API_BASE}/products`);
        const products = await response.json();
        
        container.innerHTML = '';
        products.forEach(p => {
            const col = document.createElement('div');
            col.className = 'col-md-4 col-sm-6 mb-4';
            col.innerHTML = `
                <div class="card h-100">
                    <img src="${p.image}" class="card-img-top" alt="${p.product_name}">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title fw-bold">${p.product_name}</h5>
                        <p class="card-text fs-5 text-primary fw-semibold">${formatPrice(p.price)}</p>
                        <button class="btn btn-primary mt-auto w-100 fw-bold" onclick='addToCart(${JSON.stringify(p)})'>
                            <i class="bi bi-cart-plus me-2"></i> Add to Cart
                        </button>
                    </div>
                </div>
            `;
            container.appendChild(col);
        });
    } catch (error) {
        console.error('Error:', error);
        container.innerHTML = `<div class="col-12 text-center text-danger">Failed to load products. Ensure server is running.</div>`;
    }
}

// Simulated Encryption using Base64
// In a real application, you'd use a robust library like Web Crypto API or Forge to encrypt with an RSA public key.
function simulateEncryption(dataObj) {
    console.log('[SECURITY ENGINE] Simulating RSA/AES encryption before transmission...');
    const jsonStr = JSON.stringify(dataObj);
    return btoa(jsonStr); // Base64 encoding mock
}
