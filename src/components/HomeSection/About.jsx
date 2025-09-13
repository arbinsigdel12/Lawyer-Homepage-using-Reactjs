import { useEffect, useRef, useState } from "react";
import "./About.css";

// Custom hook to animate numbers
function useCountUp(target, duration = 1500, start = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let startVal = 0;
    const increment = target / (duration / 16); // ~60fps
    const timer = setInterval(() => {
      startVal += increment;
      if (startVal >= target) {
        clearInterval(timer);
        setCount(target);
      } else {
        setCount(Math.floor(startVal));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [target, duration, start]);

  return count;
}

export default function About() {
  const [progress, setProgress] = useState({
    criminal: 0,
    marriage: 0,
    corporate: 0,
    property: 0,
  });

  const [startAnimation, setStartAnimation] = useState(false);
  const aboutRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStartAnimation(true);
          setProgress({
            criminal: 85,
            marriage: 70,
            corporate: 75,
            property: 65,
          });
        }
      },
      { threshold: 0.3 } // triggers when 30% of section is visible
    );

    if (aboutRef.current) {
      observer.observe(aboutRef.current);
    }

    return () => {
      if (aboutRef.current) observer.unobserve(aboutRef.current);
    };
  }, []);

  return (
    <section className="about-container" ref={aboutRef}>
      <h2>About Us</h2>
      <p className="about-description">
        Welcome to <strong>Law Firm Name</strong>. We are a team of experienced
        and dedicated legal professionals committed to delivering justice and
        providing high-quality legal services tailored to our clients’ needs.
      </p>

      <h3>Our Experience</h3>
      <div className="experience-list">
        <ExperienceItem
          label="Criminal Cases"
          value={progress.criminal}
          start={startAnimation}
        />
        <ExperienceItem
          label="Marriage / Family Cases"
          value={progress.marriage}
          start={startAnimation}
        />
        <ExperienceItem
          label="Corporate Law"
          value={progress.corporate}
          start={startAnimation}
        />
        <ExperienceItem
          label="Property Disputes"
          value={progress.property}
          start={startAnimation}
        />
      </div>
    </section>
  );
}

function ExperienceItem({ label, value, start }) {
  const count = useCountUp(value, 1500, start);

  return (
    <div className="experience-item">
      <span>{label}</span>
      <div className="bar">
        <div className="fill" style={{ width: `${start ? value : 0}%` }}>
          {start ? count : 0}%
        </div>
      </div>
    </div>
  );
}
