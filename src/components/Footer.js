// components/Footer.js
import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-top">
          <h3>ConcretePoles India Ltd.</h3>
          <p className="muted">
            Leading manufacturer of premium concrete poles for infrastructure development across India. 
            Delivering quality, reliability, and innovation since 1994.
          </p>
          <div className="highlights">
            {['ISO 9001:2015', 'Green Manufacturing', '30+ Years Experience', 'Nationwide Presence', 'Quality First', 'Innovation Driven']
              .map((h, i) => (
                <span key={i} className="highlight">{h}</span>
              ))}
          </div>
        </div>

        <div className="footer-bottom muted">
          © {new Date().getFullYear()} ConcretePoles India Ltd. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
