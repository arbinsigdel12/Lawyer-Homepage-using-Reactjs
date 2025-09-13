import { motion } from "framer-motion";
import LawyerImage from "../../assets/lawyer.jpg";
import "./Hero.css";

export default function Hero() {
  return (
    <section id="home" className="hero">
      {/* Photo */}
      <motion.div
        className="hero-photo"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1 }}
      >
        <img src={LawyerImage} alt="Lawyer" />
      </motion.div>

      {/* Heading */}
      <motion.h1
        className="hero-title"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        Welcome to <span>Lawyer Name</span>
      </motion.h1>

      {/* Description */}
      <motion.p
        className="hero-description"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        Professional legal services in Criminal, Corporate, Family, and Property Law.
        We ensure integrity, expertise, and excellence for every client.
      </motion.p>

      {/* Schedule Button */}
      <motion.div
        className="hero-btn-container"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <button className="hero-btn">Schedule a Consultation</button>
      </motion.div>
    </section>
  );
}
