import { useStore } from '../context/StoreContext';

function renderStars(rating) {
  return '★'.repeat(rating) + '☆'.repeat(5 - rating);
}

export default function ReviewsSection() {
  const { reviews } = useStore();

  return (
    <section id="reviews" className="py-5">
      <div className="container">
        <h2 className="section-title">Customer Reviews</h2>
        <div className="row g-4">
          {reviews.map((review) => (
            <div key={review.id} className="col-md-4">
              <div className="review-card">
                <h5>{review.author}</h5>
                <p className="stars">{renderStars(review.rating)}</p>
                <p>{review.comment}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
