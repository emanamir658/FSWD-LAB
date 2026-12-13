import { PRODUCTS } from '../data/storeData';
import ProductCard from './ProductCard';

export default function ProductsSection() {
  return (
    <section id="products" className="container py-5">
      <h2 className="section-title">Featured Products</h2>
      <div className="row g-4">
        {PRODUCTS.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
