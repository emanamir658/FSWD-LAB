const $ = (id) => document.getElementById(id);
const money = (n) => 'Rs. ' + n.toLocaleString('en-US');

let products = [];
let cart = {}; // { productId: quantity }
try { cart = JSON.parse(localStorage.getItem('cart')) || {}; } catch {}

function el(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content !== undefined) node.textContent = content;
  return node;
}

async function api(url, body) {
  const res = await fetch(url, body && {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Something went wrong.');
  return data;
}

function show(id, message, ok) {
  $(id).textContent = message;
  $(id).className = 'mt-3 mb-0 ' + (ok ? 'text-success' : 'text-danger');
}

/* Products and reviews */
function renderProducts() {
  $('product-list').replaceChildren(...products.map((p) => {
    const col = el('div', 'col-12 col-sm-6 col-lg-3');
    const card = el('div', 'card product-card h-100');
    const img = el('img', 'card-img-top');
    img.src = p.image_url;
    img.alt = p.alt_text;
    const body = el('div', 'card-body');
    const button = el('a', 'btn btn-info w-100', 'Add to Cart');
    button.href = '#cart';
    button.addEventListener('click', () => {
      cart[p.id] = Math.min((cart[p.id] || 0) + 1, 99);
      show('order-message', '', true);
      saveCart();
    });
    body.append(el('h5', '', p.name), el('p', 'price', money(p.price)), button);
    card.append(img, body);
    col.append(card);
    return col;
  }));
}

function renderReviews(reviews) {
  $('review-list').replaceChildren(...reviews.map((r) => {
    const col = el('div', 'col-md-4');
    const card = el('div', 'review-card');
    card.append(
      el('h5', '', r.customer_name),
      el('p', 'stars', '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating)),
      el('p', '', `"${r.comment}"`)
    );
    col.append(card);
    return col;
  }));
}

/* Cart */
function saveCart() {
  try { localStorage.setItem('cart', JSON.stringify(cart)); } catch {}
  renderCart();
}

function renderCart() {
  let total = 0;
  const rows = products.filter((p) => cart[p.id]).map((p) => {
    total += p.price * cart[p.id];
    const row = el('div', 'row align-items-center g-3 mb-3');

    const info = el('div', 'col-md-6');
    info.append(el('h5', '', p.name), el('p', 'text-secondary mb-0', money(p.price) + ' each'));

    const qtyCol = el('div', 'col-md-3');
    const label = el('label', 'form-label', 'Quantity');
    label.htmlFor = 'qty-' + p.id;
    const input = el('input', 'form-control');
    Object.assign(input, { id: 'qty-' + p.id, type: 'number', min: 1, max: 99, value: cart[p.id] });
    input.addEventListener('change', () => {
      cart[p.id] = Math.min(Math.max(parseInt(input.value, 10) || 1, 1), 99);
      saveCart();
    });
    qtyCol.append(label, input);

    const sum = el('div', 'col-md-3');
    const remove = el('button', 'btn btn-outline-danger btn-sm', 'Remove');
    remove.type = 'button';
    remove.addEventListener('click', () => { delete cart[p.id]; saveCart(); });
    sum.append(el('h5', 'price mt-3', money(p.price * cart[p.id])), remove);

    row.append(info, qtyCol, sum);
    return row;
  });
  $('cart-items').replaceChildren(...(rows.length ? rows : [el('p', 'text-secondary', 'Your cart is empty.')]));
  $('cart-total').textContent = 'Total: ' + money(total);
}

/* Account */
function setUser(user) {
  $('account-forms').classList.toggle('d-none', !!user);
  $('account-info').classList.toggle('d-none', !user);
  $('account-link').textContent = user ? 'Account' : 'Login';
  if (user) $('welcome').textContent = `Signed in as ${user.fullName} (${user.email})`;
}

function onSubmit(formId, messageId, handler) {
  $(formId).addEventListener('submit', async (event) => {
    event.preventDefault();
    const form = event.target;
    const button = form.querySelector('button');
    button.disabled = true;
    show(messageId, '', true);
    try {
      await handler(Object.fromEntries(new FormData(form)), form);
    } catch (err) {
      show(messageId, err.message, false);
    } finally {
      button.disabled = false;
    }
  });
}

for (const [formId, messageId, url] of [
  ['login-form', 'login-message', '/api/login'],
  ['signup-form', 'signup-message', '/api/signup']
]) {
  onSubmit(formId, messageId, async (data, form) => {
    const { user } = await api(url, data);
    form.reset();
    setUser(user);
  });
}

$('logout').addEventListener('click', async () => {
  try { await api('/api/logout', {}); setUser(null); }
  catch (err) { alert(err.message); }
});

/* Checkout */
onSubmit('checkout-form', 'order-message', async (data, form) => {
  const items = products.filter((p) => cart[p.id]).map((p) => ({ productId: p.id, quantity: cart[p.id] }));
  if (!items.length) throw new Error('Your cart is empty.');
  const order = await api('/api/orders', { ...data, items });
  cart = {};
  saveCart();
  form.reset();
  show('order-message', `Order #${order.orderId} placed. Total: ${money(order.total)}`, true);
});

/* Start */
api('/api/products')
  .then((data) => { products = data; renderProducts(); renderCart(); })
  .catch(() => $('product-list').replaceChildren(el('p', 'text-danger', 'Could not load products.')));
api('/api/reviews')
  .then(renderReviews)
  .catch(() => $('review-list').replaceChildren(el('p', 'text-danger', 'Could not load reviews.')));
api('/api/me').then(({ user }) => setUser(user)).catch(() => {});
