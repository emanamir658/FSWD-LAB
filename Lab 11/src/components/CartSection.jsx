import { formatPrice } from '../data/storeData';
import { useStore } from '../context/StoreContext';

export default function CartSection() {
  const { cart, cartTotal, updateQuantity, removeFromCart } = useStore();

  return (
    <section id="cart" className="container py-5">
      <h2 className="section-title">🛒 Your Shopping Cart</h2>

      <div className="cart-box">
        {cart.length === 0 ? (
          <div className="text-center py-4">
            <p className="text-secondary mb-3">Your cart is currently empty.</p>
            <a href="#products" className="btn btn-info">
              Browse Products
            </a>
          </div>
        ) : (
          <>
            {cart.map((item, idx) => (
              <div key={item.id}>
                <div className="row align-items-center g-3">
                  <div className="col-md-6">
                    <h5>{item.name}</h5>
                    <p className="text-secondary mb-0">
                      {formatPrice(item.price)} each
                    </p>
                  </div>

                  <div className="col-md-3">
                    <label
                      htmlFor={`quantity-${item.id}`}
                      className="form-label"
                    >
                      Quantity
                    </label>
                    <input
                      id={`quantity-${item.id}`}
                      type="number"
                      className="form-control"
                      value={item.quantity}
                      min="1"
                      onChange={(e) =>
                        updateQuantity(item.id, e.target.value)
                      }
                    />
                  </div>

                  <div className="col-md-3">
                    <h5 className="price mt-3">
                      {formatPrice(item.price * item.quantity)}
                    </h5>
                    <button
                      className="btn btn-outline-danger btn-sm"
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
                {idx < cart.length - 1 && <hr />}
              </div>
            ))}

            <hr />

            <div className="d-flex justify-content-between align-items-center">
              <h5>Total: {formatPrice(cartTotal)}</h5>
              <a href="#checkout" className="btn btn-info">
                Checkout →
              </a>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
