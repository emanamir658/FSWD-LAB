import { StoreProvider } from './context/StoreContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductsSection from './components/ProductsSection';
import ReviewsSection from './components/ReviewsSection';
import AccountSection from './components/AccountSection';
import CartSection from './components/CartSection';
import CheckoutSection from './components/CheckoutSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <StoreProvider>
      <Navbar />
      <Hero />
      <ProductsSection />
      <ReviewsSection />
      <AccountSection />
      <CartSection />
      <CheckoutSection />
      <Footer />
    </StoreProvider>
  );
}
