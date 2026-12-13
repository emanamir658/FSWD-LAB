export const PRODUCTS = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 4500,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    alt: 'Headphones',
  },
  {
    id: 2,
    name: 'Classic Watch',
    price: 3200,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    alt: 'Watch',
  },
  {
    id: 3,
    name: 'Sport Shoes',
    price: 5000,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
    alt: 'Shoes',
  },
  {
    id: 4,
    name: 'Digital Camera',
    price: 8500,
    image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500',
    alt: 'Camera',
  },
];

export const REVIEWS = [
  {
    id: 1,
    author: 'Ali Ahmed',
    rating: 5,
    comment: '"Great products and a smooth shopping experience!"',
  },
  {
    id: 2,
    author: 'Sarah Khan',
    rating: 5,
    comment: '"Beautiful quality and reasonable prices."',
  },
  {
    id: 3,
    author: 'Hamza Malik',
    rating: 4,
    comment: '"Good collection. I would shop here again."',
  },
];

export function formatPrice(amount) {
  return `Rs. ${amount.toLocaleString('en-PK')}`;
}
