import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import LawyerImage from "../../assets/lawyer.jpg";
import "./Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false); 
  const [mobileMenu, setMobileMenu] = useState(false); 
  const mobileMenuRef = useRef(null);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  // Auto-close mobile menu and dropdown on window resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setMobileMenu(false);
        setOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Close mobile menu/dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) {
        setMobileMenu(false);
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="navbar">
      {/* Logo + Name */}
      <div className="logo">
        <img src={LawyerImage} alt="Logo" />
        <span className="lawyer-name">Basudev Sigdel</span>
      </div>

      {/* Desktop menu */}
      <ul className="nav-links desktop">
        <li><Link className={isActive("/") ? "active-link" : ""} to="/">Home</Link></li>
        <li><Link className={isActive("/about") ? "active-link" : ""} to="/about">About</Link></li>

        {/* Desktop Dropdown */}
        <li
          className="dropdown"
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
        >
          <button className={isActive("/criminal") || isActive("/corporate") || isActive("/family") || isActive("/property") ? "active-link" : ""}>
            Practice Areas ▼
          </button>
          <AnimatePresence>
            {open && (
              <motion.ul
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="dropdown-menu"
              >
                <li><Link className={isActive("/criminal") ? "active-link" : ""} to="/criminal">Criminal Law</Link></li>
                <li><Link className={isActive("/corporate") ? "active-link" : ""} to="/corporate">Corporate Law</Link></li>
                <li><Link className={isActive("/family") ? "active-link" : ""} to="/family">Family Law</Link></li>
                <li><Link className={isActive("/property") ? "active-link" : ""} to="/property">Property Law</Link></li>
              </motion.ul>
            )}
          </AnimatePresence>
        </li>

        <li><Link className={isActive("/blog") ? "active-link" : ""} to="/blog">Blog</Link></li>
        <li><Link className={isActive("/contact") ? "active-link" : ""} to="/contact">Contact</Link></li>
      </ul>

      <Link to="/admin" className="sign-in-btn desktop">Sign In</Link>

      {/* Hamburger icon */}
      <div className="hamburger" onClick={() => setMobileMenu(!mobileMenu)}>
        <div className="bar"></div>
        <div className="bar"></div>
        <div className="bar"></div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenu && (
          <motion.ul
            ref={mobileMenuRef}
            className="nav-links mobile"
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 300, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <li><Link onClick={() => { setMobileMenu(false); setOpen(false); }} to="/">Home</Link></li>
            <li><Link onClick={() => { setMobileMenu(false); setOpen(false); }} to="/about">About</Link></li>

            {/* Mobile Dropdown */}
            <li className="dropdown-mobile">
              <button onClick={() => setOpen(!open)}>Practice Areas ▼</button>
              <AnimatePresence>
                {open && (
                  <motion.ul
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="dropdown-menu"
                  >
                    <li><Link onClick={() => { setMobileMenu(false); setOpen(false); }} to="/criminal">Criminal Law</Link></li>
                    <li><Link onClick={() => { setMobileMenu(false); setOpen(false); }} to="/corporate">Corporate Law</Link></li>
                    <li><Link onClick={() => { setMobileMenu(false); setOpen(false); }} to="/family">Family Law</Link></li>
                    <li><Link onClick={() => { setMobileMenu(false); setOpen(false); }} to="/property">Property Law</Link></li>
                  </motion.ul>
                )}
              </AnimatePresence>
            </li>

            <li><Link onClick={() => { setMobileMenu(false); setOpen(false); }} to="/blog">Blog</Link></li>
            <li><Link onClick={() => { setMobileMenu(false); setOpen(false); }} to="/contact">Contact</Link></li>
            <li><Link onClick={() => { setMobileMenu(false); setOpen(false); }} to="/admin" className="sign-in-btn">Sign In</Link></li>
          </motion.ul>
        )}
      </AnimatePresence>
    </nav>
  );
}
