import { useState } from "react";
import "./Testimonials.css";

const dummyTestimonials = [
  { id: 1, name: "John Doe", review: "Great service, highly recommend!", rating: 5 },
  { id: 2, name: "Jane Smith", review: "Very professional and timely.", rating: 4 },
  { id: 3, name: "Alice Brown", review: "Helpful and responsive team.", rating: 5 },
];

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState(dummyTestimonials);

  return (
    <section className="testimonials">
      <h2>What Our Clients Say</h2>
      <div className="testimonial-cards">
        {testimonials.map((t) => (
          <div key={t.id} className="testimonial-card">
            <p className="review">"{t.review}"</p>
            <p className="name">— {t.name}</p>
            <div className="rating">
              {[...Array(5)].map((_, i) => (
                <span key={i} className={i < t.rating ? "filled" : ""}>★</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
