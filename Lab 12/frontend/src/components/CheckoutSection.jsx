import { useState, useEffect } from 'react';
import { formatPrice } from '../data/storeData';
import { useStore } from '../context/StoreContext';

export default function CheckoutSection() {
  const { user, cart, cartTotal, orders, placeOrder } = useStore();

  const [fullName, setFullName] = useState(user?.name || '');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    if (user?.name && !fullName) {
      setFullName(user.name);
    }
  }, [user, fullName]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await placeOrder({ fullName, address, paymentMethod });
    setFeedback(res);
    if (res.ok) {
      setAddress('');
    }
  };

  return (
    <section id="checkout" className="container py-5">
      <h2 className="section-title">Checkout</h2>

      <div className="form-card">
        <form onSubmit={handleSubmit}>
          <label className="form-label">Full Name</label>
          <input
            type="text"
            className="form-control mb-3"
            placeholder="Enter your name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />

          <label className="form-label">Delivery Address</label>
          <textarea
            className="form-control mb-3"
            rows="3"
            placeholder="Enter your address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />

          <label className="form-label">Payment Method</label>
          <select
            className="form-select mb-3"
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
          >
            <option>Cash on Delivery</option>
            <option>Credit / Debit Card</option>
          </select>

          {feedback && (
            <div
              className={`alert ${
                feedback.ok ? 'alert-info' : 'alert-danger'
              } py-2`}
            >
              {feedback.message}
            </div>
          )}

          <button
            type="submit"
            className="btn btn-info w-100"
            disabled={cart.length === 0}
          >
            Place Order ({formatPrice(cartTotal)})
          </button>
        </form>

        {orders.length > 0 && (
          <div className="mt-4 pt-3 border-top border-secondary">
            <h5 className="mb-3">Recent Orders</h5>
            {orders.slice(0, 3).map((order) => (
              <div
                key={order.id}
                className="d-flex justify-content-between small text-secondary mb-2"
              >
                <span>
                  #{order.id} — {order.fullName} ({order.items.length} item
                  {order.items.length > 1 ? 's' : ''})
                </span>
                <span className="text-info">{formatPrice(order.total)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
