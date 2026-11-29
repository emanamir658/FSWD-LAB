/**
 * ShopZone Store - Frontend Controller & Request Lifecycle Visualizer
 */

// Application State
let cart = [
    { productId: 1, title: 'Wireless Headphones', price: 4500, quantity: 1 }
];
let authToken = localStorage.getItem('shopzone_token') || '';
let currentUser = JSON.parse(localStorage.getItem('shopzone_user') || 'null');

// DOM Elements
const logOutput = document.getElementById('flowLogOutput');
const latencyDisplay = document.getElementById('traceLatency');
const userStatusBadge = document.getElementById('userStatusBadge');
const navAccountLink = document.getElementById('navAccountLink');
const cartCountElem = document.getElementById('cartCount');
const cartTotalElem = document.getElementById('cartTotalPrice');

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    updateAuthDisplay();
    renderCart();
    loadProducts();
    loadReviews();
});

/**
 * Universal API Caller with Stage Tracking and Error Catching
 */
async function apiCall(endpoint, options = {}) {
    const startTime = performance.now();
    resetStageBadges();

    // Prepare headers
    const headers = {
        'Content-Type': 'application/json',
        ...(options.headers || {})
    };
    if (authToken && !headers['Authorization']) {
        headers['Authorization'] = `Bearer ${authToken}`;
    }

    try {
        logToTerminal(`[CLIENT] Dispatching ${options.method || 'GET'} ${endpoint}...`);
        
        // Highlight Stage 1 (Middleware always reached)
        highlightStep(1);

        const response = await fetch(endpoint, {
            ...options,
            headers
        });

        const elapsed = Math.round(performance.now() - startTime);
        const data = await response.json();

        latencyDisplay.textContent = `Latency: ${elapsed}ms | Status: ${response.status} ${response.statusText}`;

        if (!response.ok) {
            handleApiError(response.status, data);
            return { ok: false, status: response.status, data };
        }

        // Successfully passed stages
        handleApiSuccess(data);
        return { ok: true, status: response.status, data: data.data || data };
    } catch (err) {
        const elapsed = Math.round(performance.now() - startTime);
        latencyDisplay.textContent = `Network Error (${elapsed}ms)`;
        highlightStep(8, true);
        logToTerminal(`[CLIENT ERROR] ${err.message}`);
        showToast('Network error or server unreachable', 'danger');
        return { ok: false, error: err };
    }
}

/**
 * Stage Visualizer Utilities
 */
function resetStageBadges() {
    for (let i = 1; i <= 8; i++) {
        const badge = document.getElementById(`step-${i}`);
        if (badge) {
            badge.className = 'flow-step-badge';
        }
    }
}

function highlightStep(stepNum, isError = false) {
    const badge = document.getElementById(`step-${stepNum}`);
    if (badge) {
        badge.className = `flow-step-badge ${isError ? 'error-step' : 'active-step'}`;
    }
}

function logToTerminal(message) {
    if (logOutput) {
        logOutput.textContent = message;
    }
}

function appendToTerminal(message) {
    if (logOutput) {
        logOutput.textContent += '\n' + message;
        logOutput.parentElement.scrollTop = logOutput.parentElement.scrollHeight;
    }
}

function handleApiSuccess(responsePayload) {
    // Light up normal lifecycle pipeline: 1, 2, 3, 4, 5, 6, 7
    [1, 2, 3, 4, 5, 6, 7].forEach((step, idx) => {
        setTimeout(() => highlightStep(step), idx * 80);
    });

    if (responsePayload && responsePayload.flowTrace && Array.isArray(responsePayload.flowTrace)) {
        let traceText = `=== NESTJS REQUEST LIFECYCLE TRACE (RequestId: ${responsePayload.requestId}) ===\n`;
        responsePayload.flowTrace.forEach((traceItem) => {
            traceText += `\n${traceItem}`;
        });
        traceText += `\n\n[CLIENT] Received standardized payload (${responsePayload.statusCode} OK) in JSON format.`;
        logToTerminal(traceText);
    } else {
        logToTerminal(JSON.stringify(responsePayload, null, 2));
    }
}

function handleApiError(statusCode, errorPayload) {
    logToTerminal(`=== REQUEST HALTED / EXCEPTION CAUGHT (Status: ${statusCode}) ===\n`);

    if (statusCode === 401 || statusCode === 403) {
        // Guard failed!
        highlightStep(1);
        highlightStep(2, true);
        highlightStep(8, true);
        appendToTerminal(`[2. GUARD] Check Failed -> Rejection at Guard level`);
    } else if (statusCode === 400) {
        // Pipe failed!
        highlightStep(1);
        highlightStep(2);
        highlightStep(3);
        highlightStep(4, true);
        highlightStep(8, true);
        appendToTerminal(`[4. PIPE] ValidationPipe rejected invalid request payload`);
    } else {
        // General or Service Exception
        highlightStep(1);
        highlightStep(2);
        highlightStep(3);
        highlightStep(4);
        highlightStep(5);
        highlightStep(6, true);
        highlightStep(8, true);
        appendToTerminal(`[6. SERVICE / UNHANDLED] Exception occurred`);
    }

    if (errorPayload && errorPayload.flowTrace) {
        errorPayload.flowTrace.forEach((traceItem) => {
            appendToTerminal(traceItem);
        });
    }

    appendToTerminal(`\n[8. EXCEPTION FILTER RESPONSE]:\n` + JSON.stringify(errorPayload, null, 2));
    showToast(errorPayload.message || 'Request failed', 'danger');
}

/**
 * Toast Notifications
 */
function showToast(message, type = 'info') {
    const toast = document.getElementById('toastNotification');
    const toastContent = document.getElementById('toastContent');
    if (!toast || !toastContent) return;

    toast.className = `alert alert-${type} alert-dismissible shadow-lg`;
    toastContent.innerHTML = `<strong>${type.toUpperCase()}:</strong> ${Array.isArray(message) ? message.join(', ') : message}`;
    toast.style.display = 'block';

    setTimeout(() => {
        toast.style.display = 'none';
    }, 4500);
}

/**
 * Products Module APIs
 */
async function loadProducts(searchQuery = '') {
    const url = searchQuery ? `/api/products?search=${encodeURIComponent(searchQuery)}` : '/api/products';
    const res = await apiCall(url);
    if (res.ok && Array.isArray(res.data)) {
        renderProducts(res.data);
    }
}

function searchProducts() {
    const query = document.getElementById('productSearchInput').value.trim();
    loadProducts(query);
}

function resetProductSearch() {
    document.getElementById('productSearchInput').value = '';
    loadProducts();
}

function renderProducts(products) {
    const container = document.getElementById('productsContainer');
    if (!container) return;

    if (products.length === 0) {
        container.innerHTML = '<div class="col-12 text-center text-secondary py-5">No products matched your search.</div>';
        return;
    }

    container.innerHTML = products.map(product => `
        <div class="col-12 col-sm-6 col-lg-3">
            <div class="card product-card h-100">
                <img src="${product.imageUrl}" class="card-img-top" alt="${product.title}">
                <div class="card-body d-flex flex-column">
                    <span class="badge bg-secondary mb-2 align-self-start">${product.category}</span>
                    <h5>${product.title}</h5>
                    <p class="text-secondary small flex-grow-1">${product.description || ''}</p>
                    <p class="price mb-3">Rs. ${product.price.toLocaleString()}</p>
                    <button class="btn btn-info w-100 mt-auto" onclick="addToCart(${product.id}, '${escapeQuotes(product.title)}', ${product.price})">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function escapeQuotes(str) {
    return (str || '').replace(/'/g, "\\'");
}

/**
 * Reviews Module APIs
 */
async function loadReviews() {
    const res = await apiCall('/api/reviews');
    if (res.ok && Array.isArray(res.data)) {
        renderReviews(res.data);
    }
}

function renderReviews(reviews) {
    const container = document.getElementById('reviewsContainer');
    if (!container) return;

    container.innerHTML = reviews.map(r => `
        <div class="col-md-4">
            <div class="review-card">
                <h5>${r.name}</h5>
                <p class="stars">${r.stars || '★★★★★'}</p>
                <p>"${r.comment}"</p>
                <small class="text-secondary">${new Date(r.createdAt).toLocaleDateString()}</small>
            </div>
        </div>
    `).join('');
}

async function handleReviewSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('reviewAuthor').value.trim();
    const rating = parseInt(document.getElementById('reviewRating').value, 10);
    const comment = document.getElementById('reviewComment').value.trim();

    const res = await apiCall('/api/reviews', {
        method: 'POST',
        body: JSON.stringify({ name, rating, comment })
    });

    if (res.ok) {
        showToast('Thank you! Your review has been published.', 'success');
        document.getElementById('reviewForm').reset();
        const modal = bootstrap.Modal.getInstance(document.getElementById('reviewModal'));
        if (modal) modal.hide();
        loadReviews();
    }
}

/**
 * Cart Functionality
 */
function addToCart(productId, title, price) {
    const existing = cart.find(item => item.productId === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ productId, title, price, quantity: 1 });
    }
    renderCart();
    showToast(`Added "${title}" to your cart!`, 'info');
}

function updateCartQuantity(productId, newQty) {
    const qty = parseInt(newQty, 10);
    if (isNaN(qty) || qty <= 0) {
        removeFromCart(productId);
        return;
    }
    const item = cart.find(i => i.productId === productId);
    if (item) {
        item.quantity = qty;
        renderCart();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.productId !== productId);
    renderCart();
}

function renderCart() {
    const cartList = document.getElementById('cartItemsList');
    if (!cartList) return;

    const totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    if (cartCountElem) cartCountElem.textContent = totalCount;

    if (cart.length === 0) {
        cartList.innerHTML = '<p class="text-secondary text-center py-4">Your cart is currently empty. Explore our products above!</p>';
        if (cartTotalElem) cartTotalElem.textContent = 'Rs. 0';
        return;
    }

    let grandTotal = 0;
    cartList.innerHTML = cart.map(item => {
        const itemSubtotal = item.price * item.quantity;
        grandTotal += itemSubtotal;
        return `
            <div class="row align-items-center g-3 py-2 border-bottom border-secondary border-opacity-25">
                <div class="col-md-6">
                    <h5 class="mb-1">${item.title}</h5>
                    <p class="text-secondary mb-0">Rs. ${item.price.toLocaleString()} each</p>
                </div>
                <div class="col-md-3">
                    <label class="form-label small text-secondary">Quantity</label>
                    <input type="number" class="form-control" value="${item.quantity}" min="1"
                           onchange="updateCartQuantity(${item.productId}, this.value)">
                </div>
                <div class="col-md-3 d-flex justify-content-between align-items-center">
                    <h5 class="price mb-0">Rs. ${itemSubtotal.toLocaleString()}</h5>
                    <button class="btn btn-outline-danger btn-sm" type="button"
                            onclick="removeFromCart(${item.productId})">
                        Remove
                    </button>
                </div>
            </div>
        `;
    }).join('');

    if (cartTotalElem) {
        cartTotalElem.textContent = `Rs. ${grandTotal.toLocaleString()}`;
    }
}

/**
 * Checkout APIs (Orders Module)
 */
async function handleCheckout(e) {
    e.preventDefault();

    if (cart.length === 0) {
        showToast('Please add items to your cart before checking out.', 'warning');
        return;
    }

    const fullName = document.getElementById('orderFullName').value.trim();
    const address = document.getElementById('orderAddress').value.trim();
    const paymentMethod = document.getElementById('orderPaymentMethod').value;

    const orderPayload = {
        fullName,
        address,
        paymentMethod,
        items: cart.map(c => ({ productId: c.productId, quantity: c.quantity }))
    };

    const res = await apiCall('/api/orders', {
        method: 'POST',
        body: JSON.stringify(orderPayload)
    });

    if (res.ok) {
        showToast(`Order Placed Successfully! Order #${res.data.orderNumber} for Rs. ${res.data.totalAmount.toLocaleString()}`, 'success');
        cart = [];
        renderCart();
        document.getElementById('checkoutForm').reset();
    }
}

/**
 * Authentication Module
 */
async function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    const res = await apiCall('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
    });

    if (res.ok) {
        authToken = res.data.token;
        currentUser = res.data.user;
        localStorage.setItem('shopzone_token', authToken);
        localStorage.setItem('shopzone_user', JSON.stringify(currentUser));
        updateAuthDisplay();
        showToast(`Welcome back, ${currentUser.fullName}!`, 'success');
        document.getElementById('loginForm').reset();
    }
}

async function handleSignup(e) {
    e.preventDefault();
    const fullName = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;

    const res = await apiCall('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({ fullName, email, password })
    });

    if (res.ok) {
        authToken = res.data.token;
        currentUser = res.data.user;
        localStorage.setItem('shopzone_token', authToken);
        localStorage.setItem('shopzone_user', JSON.stringify(currentUser));
        updateAuthDisplay();
        showToast(`Account created successfully! Welcome to ShopZone, ${currentUser.fullName}!`, 'success');
        document.getElementById('signupForm').reset();
    }
}

function updateAuthDisplay() {
    if (currentUser && authToken) {
        userStatusBadge.innerHTML = `🟢 Logged in as: <strong>${currentUser.fullName}</strong> (${currentUser.role}) <button class="btn btn-link btn-sm text-danger p-0 ms-2" onclick="logout()">Logout</button>`;
        navAccountLink.textContent = `Profile (${currentUser.role})`;
        navAccountLink.onclick = viewProfile;
    } else {
        userStatusBadge.innerHTML = `👤 Guest (Not Logged In)`;
        navAccountLink.textContent = 'Login';
        navAccountLink.onclick = null;
    }
}

function logout() {
    authToken = '';
    currentUser = null;
    localStorage.removeItem('shopzone_token');
    localStorage.removeItem('shopzone_user');
    updateAuthDisplay();
    showToast('Logged out of ShopZone.', 'info');
}

async function viewProfile() {
    const res = await apiCall('/api/auth/profile');
    if (res.ok) {
        showToast(`Profile Verified: ${res.data.fullName} | Role: ${res.data.role}`, 'info');
    }
}

/**
 * Interactive Request Flow Demonstrations
 */

// 1. Full Pipeline Simulation
async function simulateFullPipeline() {
    // Uses demo token to guarantee guard authorization
    const tempToken = authToken || 'user_demo_customer_token_valid';
    await apiCall('/api/request-flow/simulate-pipeline', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${tempToken}` },
        body: JSON.stringify({ message: 'Hello from ShopZone Request Lifecycle Simulator!' })
    });
}

// 2. Guard Rejection (401 Unauthorized)
async function testGuardRejection() {
    await apiCall('/api/request-flow/simulate-pipeline', {
        method: 'POST',
        headers: { 'Authorization': '' }, // No token provided!
        body: JSON.stringify({ message: 'This will be blocked by AuthGuard' })
    });
}

// 3. Pipe Validation Rejection (400 Bad Request)
async function testPipeValidationRejection() {
    const tempToken = authToken || 'user_demo_customer_token_valid';
    await apiCall('/api/request-flow/simulate-pipeline', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${tempToken}` },
        body: JSON.stringify({ message: 'abc' }) // Less than 5 characters!
    });
}

// 4. Exception Filter Handling (500 Internal Server Error)
async function testExceptionFilter() {
    await apiCall('/api/request-flow/simulate-service-error');
}
