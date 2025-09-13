import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/siteWide/Navbar.jsx";
import Hero from "./components/HomeSection/Hero.jsx";
import About from "./components/HomeSection/About.jsx";
import PracticeAreas from "./components/HomeSection/PracticeAreas.jsx";
import Blog from "./components/Blog/Blog.jsx";
import BlogPost from "./components/Blog/BlogPost.jsx";
import ContactUs from "./components/HomeSection/ContactUs.jsx";
import Testimonials from "./components/HomeSection/Testimonials.jsx";
import FAQ from "./components/HomeSection/FAQ.jsx";
import AdminBlog from "./components/Blog/AdminBlog.jsx";
import Footer from "./components/siteWide/Footer.jsx";
import Terms from "./components/Utility/Terms.jsx";
import Privacy from "./components/Utility/Privacy.jsx";
import Services from "./components/Utility/Services.jsx";
import './App.css';


export default function App() {
  const [posts,setPosts]= useState([]);
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <div className="main-content">
          <Routes>
            {/* Home page */}
            <Route
              path="/"
              element={
                <>
                  <Hero />
                  <PracticeAreas />
                  <About/>
                  <ContactUs/>
                  <Testimonials/>
                  <FAQ/>
                </>
              }
            />

            {/* About page */}
            <Route path="/about" element={<About />} />

            {/* Practice Areas Pages */}
            <Route
              path="/criminal"
              element={
                <div style={{ padding: "2rem", textAlign: "center" }}>
                  Criminal Law Page
                </div>
              }
            />
            <Route
              path="/corporate"
              element={
                <div style={{ padding: "2rem", textAlign: "center" }}>
                  Corporate Law Page
                </div>
              }
            />
            <Route
              path="/family"
              element={
                <div style={{ padding: "2rem", textAlign: "center" }}>
                  Family Law Page
                </div>
              }
            />
            <Route
              path="/property"
              element={
                <div style={{ padding: "2rem", textAlign: "center" }}>
                  Property Law Page
                </div>
              }
            />

            {/* Blog pages */}
            <Route path="/blog" element={<Blog posts={posts} />} />
            <Route path="/blog/:id" element={<BlogPost posts={posts} />} />
            <Route path="/admin" element={<AdminBlog posts={posts} setPosts={setPosts} />} />


            {/* Contact */}
            <Route
              path="/contact"
              element={
                <div style={{ padding: "2rem", textAlign: "center" }}>
                  <ContactUs/>
                </div>
              }
            />

            {/* Admin */}
            <Route
              path="/admin"
              element={
                <div style={{ padding: "2rem", textAlign: "center" }}>
                  Admin Login Page
                </div>
              }
            />

            {/* Fallback for unknown routes */}
            <Route
              path="*"
              element={
                <div style={{ padding: "2rem", textAlign: "center" }}>
                  404 - Page Not Found
                </div>
              }
            />
            <Route path="/terms" element={<Terms />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/services" element={<Services />} />

          </Routes>
        </div>
        <Footer />
      </div>          
    </Router>
  );
}
