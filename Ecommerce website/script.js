// Existing code...

let products = [];

document.addEventListener('DOMContentLoaded', () => {
    fetchProducts();
    // ... other event listeners
});

async function fetchProducts() {
    const loading = document.getElementById('loading');
    const error = document.getElementById('error');
    try {
        loading.style.display = 'block';
        error.style.display = 'none';
        const response = await fetch('https://fakestoreapi.com/products');
        products = await response.json();
        // Filter for clothing categories
        products = products.filter(p => p.category === "men's clothing" || p.category === "women's clothing");
        displayProducts(products);
        displayOrders();
    } catch (err) {
        error.textContent = 'Failed to load products. Please try again.';
        error.style.display = 'block';
    } finally {
        loading.style.display = 'none';
    }
}

function displayProducts(products) {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = '';
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.title}" loading="lazy">
            <h3>${product.title}</h3>
            <p>$${product.price}</p>
            <p>Rating: ${product.rating.rate}/5</p>
            <button onclick="showProductDetail(${product.id})" aria-label="View ${product.title} details">View Details</button>
        `;
        grid.appendChild(card);
        VanillaTilt.init(card, { max: 15, speed: 400, glare: true });
    });
}
// Add hamburger menu toggle
document.addEventListener('DOMContentLoaded', () => {
    // ... existing listeners ...

    const hamburger = document.getElementById('hamburger');
    const mobileNav = document.getElementById('mobile-nav');
    hamburger.addEventListener('click', () => {
        mobileNav.classList.toggle('active');
    });

    // Update mobile cart count
    updateCartCount = () => {
        const count = cart.reduce((sum, item) => sum + item.quantity, 0);
        document.getElementById('cart-count').textContent = count;
        document.getElementById('cart-count-mobile').textContent = count;
    };

    // Update mobile login status
    updateLoginStatus = () => {
        const loginLink = document.getElementById('login-link');
        const loginLinkMobile = document.getElementById('login-link-mobile');
        const name = user ? `Hi, ${user.name}` : 'Login';
        loginLink.textContent = name;
        loginLinkMobile.textContent = name;
    };
});

// ... rest of the script