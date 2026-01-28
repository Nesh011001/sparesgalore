const API_BASE = 'http://localhost:8000/api'; // Adjust to your backend URL
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Utility to update cart count
function updateCartCount() {
    document.getElementById('cart-count').textContent = cart.length;
}

// Fetch and display products
async function loadProducts(search = '', category = '') {
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (category) params.append('category', category);
    const response = await fetch(`${API_BASE}/products/?${params}`);
    const products = await response.json();
    const list = document.getElementById('product-list');
    list.innerHTML = '';
    products.forEach(product => {
        const item = document.createElement('div');
        item.className = 'product';
        item.innerHTML = `
            <img src="${product.image || 'https://via.placeholder.com/250x150?text=No+Image'}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <p>$${product.price}</p>
            <button onclick="addToCart(${product.id}, '${product.name}', ${product.price})">Add to Cart</button>
        `;
        list.appendChild(item);
    });
}

// Fetch and display categories
async function loadCategories() {
    const response = await fetch(`${API_BASE}/categories/`);
    const categories = await response.json();
    const list = document.getElementById('category-list');
    const filter = document.getElementById('category-filter');
    list.innerHTML = '';
    filter.innerHTML = '<option value="">All Categories</option>';
    categories.forEach(category => {
        const item = document.createElement('div');
        item.className = 'category';
        item.innerHTML = `<h3>${category.name}</h3>`;
        list.appendChild(item);
        const option = document.createElement('option');
        option.value = category.name;
        option.textContent = category.name;
        filter.appendChild(option);
    });
}

// Add to cart
function addToCart(id, name, price) {
    cart.push({ id, name, price });
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    loadCart();
}

// Load cart
function loadCart() {
    const items = document.getElementById('cart-items');
    items.innerHTML = '';
    cart.forEach((item, index) => {
        const div = document.createElement('div');
        div.innerHTML = `${item.name} - $${item.price} <button onclick="removeFromCart(${index})">Remove</button>`;
        items.appendChild(div);
    });
}

// Remove from cart
function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    loadCart();
}

// Handle order submission
document.getElementById('checkout').addEventListener('click', () => {
    document.getElementById('cart').style.display = 'none';
    document.getElementById('order-form').style.display = 'block';
});

document.getElementById('order-form-element').addEventListener('submit', async (e) => {
    e.preventDefault();
    const order = {
        name: document.getElementById('order-name').value,
        email: document.getElementById('order-email').value,
        address: document.getElementById('order-address').value,
        items: cart
    };
    await fetch(`${API_BASE}/orders/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(order)
    });
    alert('Order placed!');
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    loadCart();
    document.getElementById('order-form').style.display = 'none';
    document.getElementById('cart').style.display = 'block';
});

// Event listeners
document.getElementById('search').addEventListener('input', (e) => loadProducts(e.target.value, document.getElementById('category-filter').value));
document.getElementById('category-filter').addEventListener('change', (e) => loadProducts(document.getElementById('search').value, e.target.value));

// Initialize
loadProducts();
loadCategories();
updateCartCount();
loadCart();