import { useState } from "react";
import "./FAQ.css";

const dummyFAQ = [
  { id: 1, question: "How can I contact the law firm?", answer: "You can reach us via the Contact Us page, email, or phone." },
  { id: 2, question: "What types of cases do you handle?", answer: "We handle criminal, corporate, family, and property law cases." },
  { id: 3, question: "Do you offer consultations?", answer: "Yes, we provide initial consultations for free." },
];

export default function FAQ() {
  const [openId, setOpenId] = useState(null);

  const toggleFAQ = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="faq">
      <h2>Frequently Asked Questions</h2>
      <div className="faq-items">
        {dummyFAQ.map((item) => (
          <div key={item.id} className="faq-item">
            <div className="faq-question" onClick={() => toggleFAQ(item.id)}>
              {item.question}
              <span className="faq-toggle">{openId === item.id ? "−" : "+"}</span>
            </div>
            {openId === item.id && <div className="faq-answer">{item.answer}</div>}
          </div>
        ))}
      </div>
    </section>
  );
}
