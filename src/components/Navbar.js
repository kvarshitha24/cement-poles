import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Navbar.css";
import logo from "../logo.jpeg"; // make sure the path is correct

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="nav-fixed">
      <div className="nav-inner">
        {/* LEFT LOGO */}
        <div className="nav-left" onClick={() => navigate("/")}>
          <img src={logo} alt="ConcretePoles Logo" className="nav-logo-icon" />
          <div className="nav-brand">
            <span className="brand-main">SRI SOWBHAGYA CONSTRUCTIONS</span>
            <span className="brand-sub">India</span>
          </div>
        </div>

        {/* RIGHT MENU */}
        <div className="nav-right">
          <div className={`nav-links ${open ? "open" : ""}`}>
            <button
              className={`nav-link ${isActive("/") ? "active" : ""}`}
              onClick={() => navigate("/")}
            >
              Home
            </button>
            <button
              className={`nav-link ${isActive("/about") ? "active" : ""}`}
              onClick={() => navigate("/about")}
            >
              About Us
            </button>
            <button
              className={`nav-link ${isActive("/products") ? "active" : ""}`}
              onClick={() => navigate("/products")}
            >
              Products
            </button>
            <button
              className={`nav-link ${isActive("/gallery") ? "active" : ""}`}
              onClick={() => navigate("/gallery")}
            >
              Gallery
            </button>
            <button
              className={`nav-link nav-cta ${isActive("/enquiry") ? "active" : ""}`}
              onClick={() => navigate("/enquiry")}
            >
              Enquiry
            </button>
          </div>

          <button className="nav-toggle" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </nav>
  );
}
