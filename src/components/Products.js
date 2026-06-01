import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Lightbulb, Shield, Tractor, Zap, Building, Factory } from "lucide-react";
import "./Products.css";

export default function Products() {
  const products = [
    {
      id: 1,
      title: "Electric Poles",
      subtitle: "Power Distribution Systems",
      description:
        "Reliable energy distribution with M40 concrete grade and anti-corrosion treatment.",
      icon: <Zap size={42} />,
      highlights: [
        { label: "Height", value: "8-15m" },
        { label: "Concrete", value: "M40" },
        { label: "Wind", value: "160 km/h" },
        { label: "Life", value: "25+ yrs" },
      ],
      length: "8-15m",
      weight: "300-400kg",
      category: "Power",
    },
    {
      id: 2,
      title: "Street Light Poles",
      subtitle: "Urban Lighting Infrastructure",
      description:
        "Smart-city ready, decorative, and LED-compatible street lighting solutions.",
      icon: <Lightbulb size={42} />,
      highlights: [
        { label: "Height", value: "4-12m" },
        { label: "Design", value: "Decorative" },
        { label: "Wind", value: "160 km/h" },
        { label: "Finish", value: "Smooth" },
      ],
      length: "4-12m",
      weight: "120-250kg",
      category: "Lighting",
    },
    {
      id: 3,
      title: "Telecom Poles",
      subtitle: "Communication Networks",
      description:
        "Optimized for 4G/5G with modular designs, multiple antenna mounts, and weatherproofing.",
      icon: <Tractor size={42} />,
      highlights: [
        { label: "Height", value: "9-45m" },
        { label: "Tech", value: "5G Ready" },
        { label: "Access", value: "Easy" },
        { label: "Design", value: "Modular" },
      ],
      length: "9-45m",
      weight: "500-900kg",
      category: "Telecom",
    },
    {
      id: 4,
      title: "High-Mast Poles",
      subtitle: "Large Area Illumination",
      description:
        "Specialized for airports, ports, and stadiums with motorized lowering systems.",
      icon: <Building size={42} />,
      highlights: [
        { label: "Height", value: "20-40m" },
        { label: "Operation", value: "Motorized" },
        { label: "Coverage", value: "360°" },
        { label: "Wind", value: "200 km/h" },
      ],
      length: "20-40m",
      weight: "1500-2500kg",
      category: "Lighting",
    },
    {
      id: 5,
      title: "Sign Poles",
      subtitle: "Highway & Traffic Systems",
      description:
        "Durable gantry & cantilever structures for highways with reflective treatments.",
      icon: <Shield size={42} />,
      highlights: [
        { label: "Height", value: "6-25m" },
        { label: "Standards", value: "NHS" },
        { label: "Install", value: "Rapid" },
        { label: "Finish", value: "Durable" },
      ],
      length: "6-25m",
      weight: "400-700kg",
      category: "Traffic",
    },
    {
      id: 6,
      title: "Custom Poles",
      subtitle: "Specialized Applications",
      description:
        "Tailored solutions for unique requirements with custom foundations & designs.",
      icon: <Factory size={42} />,
      highlights: [
        { label: "Design", value: "Custom" },
        { label: "Use", value: "Special" },
        { label: "Lead", value: "Fast" },
        { label: "Support", value: "Full" },
      ],
      length: "Variable",
      weight: "Variable",
      category: "Custom",
    },
  ];

  const filterOptions = ["All", "Power", "Lighting", "Telecom", "Traffic", "Custom"];
  const [filter, setFilter] = useState("All");

  const filteredProducts =
    filter === "All" ? products : products.filter((p) => p.category === filter);

  const productRefs = useRef([]);
  const scrollToProduct = (index) => {
    if (productRefs.current[index]) {
      productRefs.current[index].scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="products-page">
      {/* Hero */}
      <h1 className="products-hero">Our Concrete Pole Products</h1>
      <p className="products-subtitle">
        Explore our range of poles designed for power, telecom, urban lighting, and
        specialized infrastructure — with smooth animations.
      </p>

      {/* Filter Bar */}
      <div className="filter-bar">
        {filterOptions.map((f) => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? "active" : ""}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Product Sections */}
      {filteredProducts.map((p, i) => (
        <motion.section
          key={p.id}
          className="product-section"
          ref={(el) => (productRefs.current[i] = el)}
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className={`product-container ${i % 2 === 0 ? "" : "reverse"}`}>
            <motion.div
              className="product-text"
              initial={{ x: i % 2 === 0 ? -80 : 80, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.7 }}
            >
              <div className="product-icon">{p.icon}</div>
              <h2>{p.title}</h2>
              <h3>{p.subtitle}</h3>
              <p>{p.description}</p>
              <div className="highlights">
                {p.highlights.map((h) => (
                  <div key={h.label} className="highlight-box">
                    <span className="highlight-value">{h.value}</span>
                    <span className="highlight-label">{h.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="product-visual"
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="visual-box">{p.icon}</div>
            </motion.div>
          </div>
        </motion.section>
      ))}

      {/* Final Comparison Table */}
      <div className="final-comparison">
        <h2>Product Comparison</h2>
        <table>
          <thead>
            <tr>
              <th>Pole Name</th>
              <th>Length</th>
              <th>Weight</th>
              <th>Category</th>
              <th>Highlights</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p, i) => (
              <tr key={p.id}>
                <td>
                  <span className="clickable-name" onClick={() => scrollToProduct(i)}>
                    {p.title}
                  </span>
                </td>
                <td>{p.length}</td>
                <td>{p.weight}</td>
                <td>{p.category}</td>
                <td>{p.highlights.map((h) => `${h.label}: ${h.value}`).join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
