import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Products from "./components/Products";
import AboutUs from "./components/AboutUs";
import Gallery from "./components/Gallery";
import Enquiry from "./components/Enquiry";

// ScrollToTop Component
function ScrollToTop() {
  const { pathname } = useLocation();

  React.useEffect(() => {
    // Jump instantly to top
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <Router>
      <div
        className="app-root"
        style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}
      >
        {/* Scroll-to-top handler */}
        <ScrollToTop />

        {/* Fixed Navbar */}
        <Navbar />

        {/* Main Content */}
        <main style={{ flex: 1, paddingTop: "70px" /* height of navbar */ }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/Gallery" element={<Gallery />} />
            <Route path="/Enquiry" element={<Enquiry />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}
