import { Link } from "react-router-dom";
import "./Footer.css"

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <p>© 2025 Your Firm Name. All Rights Reserved.</p>
        <div className="footer-links">
          <Link to="/terms">Terms & Conditions</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/services">Services</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
