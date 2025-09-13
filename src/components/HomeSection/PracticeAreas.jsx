import React from "react";
import { motion } from "framer-motion";
import "./PracticeAreas.css";

const areas = [
  { title: "Criminal Law", description: "Defending your rights and freedom in criminal cases." },
  { title: "Corporate Law", description: "Providing legal guidance for businesses and corporations." },
  { title: "Family Law", description: "Handling divorce, custody, and family-related legal matters." },
  { title: "Property Law", description: "Managing property disputes and legal ownership issues." },
  { title: "Immigration Law", description: "Helping you navigate immigration regulations and procedures." },
  { title: "Intellectual Property", description: "Protecting your creative and intellectual assets." },
];

export default function PracticeAreas() {
  return (
    <section id="practice-areas" className="practice-areas">
      <h2>Our Practice Areas</h2>
      <div className="areas-container">
        {areas.map((area, index) => (
          <motion.div
            className="area-card"
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
          >
            <h3>{area.title}</h3>
            <p>{area.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
