import { useState } from 'react';
import { formatPrice } from '../data/storeData';
import { useStore } from '../context/StoreContext';

export default function ProductCard({ product }) {
  const { addToCart } = useStore();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div className="col-12 col-sm-6 col-lg-3">
      <div className="card product-card h-100">
        <img
          src={product.image}
          className="card-img-top"
          alt={product.alt}
        />
        <div className="card-body d-flex flex-column">
          <h5>{product.name}</h5>
          <p className="price">{formatPrice(product.price)}</p>
          <button
            type="button"
            className="btn btn-info w-100 mt-auto"
            onClick={handleAdd}
          >
            {added ? 'Added ✓' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}
