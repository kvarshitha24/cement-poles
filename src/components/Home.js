// components/Home.js
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  History,
  MapPin,
  Users,
  Award,
  Shield,
  Zap,
  Building,
  Wrench,
  Factory,
  Settings,
  Lightbulb,
  Tractor,
} from "lucide-react";
import "./Home.css";

export default function Home() {
  // form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });
  // Inside your component
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // carousel
  const [currentSlide, setCurrentSlide] = useState(0);
  const carouselData = [
    {
      id: 1,
      title: "Premium Concrete Pole Manufacturing",
      description:
        "Engineering durable infrastructure solutions with precision-engineered concrete poles",
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    },

    {
      id: 2,
      title: "Infrastructure Development Partner",
      description:
        "Proud partners in building the infrastructure that powers our nation",
      image:
        "https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    },
    {
      id: 3,
      title: "Advanced Manufacturing Technology",
      description:
        "State-of-the-art production facilities ensuring superior quality and durability",
      image:
        "https://images.unsplash.com/photo-1589859762194-3b0832b000c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    },
  ];

  const productsData = [
    {
      id: 1,
      title: "Electric Poles",
      description:
        "Power distribution systems designed for 11kV to 132kV lines",
      icon: Zap,
      color: "yellow",
      heightRange: "8-15m",
      grade: "M40",
    },
    {
      id: 2,
      title: "Street Light Poles",
      description: "Urban lighting infrastructure with decorative options",
      icon: Lightbulb,
      color: "green",
      heightRange: "4-12m",
      grade: "Decorative",
    },
    {
      id: 3,
      title: "Telecom Poles",
      description: "Communication network solutions optimized for 4G/5G",
      icon: Tractor,
      color: "blue",
      heightRange: "9-45m",
      grade: "5G Ready",
    },
    {
      id: 4,
      title: "High-Mast Poles",
      description: "Large area illumination up to 40 meters height",
      icon: Building,
      color: "orange",
      heightRange: "20-40m",
      grade: "Motorized",
    },
  ];

  const clientsData = [
    {
      id: 1,
      name: "State Electricity Boards",
      category: "Government",
      description: "Primary partners in power distribution infrastructure",
      location: "Multiple States",
      projects: "50+ completed projects",
    },
    {
      id: 2,
      name: "National Highway Authority",
      category: "Infrastructure",
      description: "Highway development and traffic management systems",
      location: "National Level",
      projects: "200+ kilometers of highways",
    },
    {
      id: 3,
      name: "Smart City Projects",
      category: "Urban Development",
      description: "Urban lighting and communication network solutions",
      location: "15+ Cities",
      projects: "Smart city transformation initiatives",
    },
    {
      id: 4,
      name: "Telecommunication Companies",
      category: "Technology",
      description: "Network infrastructure for 4G/5G expansion",
      location: "Pan India",
      projects: "1000+ network sites",
    },
  ];

  const processSteps = [
    {
      step: "Design & Engineering",
      desc: "CAD-based structural analysis and design optimization",
      icon: Settings,
    },
    {
      step: "Steel Reinforcement",
      desc: "High-grade reinforcement placement and binding",
      icon: Shield,
    },
    {
      step: "Concrete Molding",
      desc: "Automated mixing with quality-controlled M40 grade",
      icon: Factory,
    },
    {
      step: "Steam Curing",
      desc: "Controlled temperature curing for optimal strength",
      icon: Zap,
    },
  ];

  // scroll helper
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  // carousel controls & autoplay
  const nextSlide = () => setCurrentSlide((s) => (s + 1) % carouselData.length);
  const prevSlide = () =>
    setCurrentSlide((s) => (s - 1 + carouselData.length) % carouselData.length);

  useEffect(() => {
    const iv = setInterval(nextSlide, 5000);
    return () => clearInterval(iv);
  }, []);

  // form handlers
  const handleInputChange = (field, value) =>
    setFormData({ ...formData, [field]: value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 2000));
    setIsSubmitting(false);
    setFormData({ name: "", email: "", phone: "", company: "", message: "" });
    alert("Quote request sent!");
  };

  // helper to map small color names to real colors
  const colorMap = {
    yellow: { bg: "#fff7ed", fg: "#f59e0b" },
    green: { bg: "#ecfdf5", fg: "#10b981" },
    blue: { bg: "#eff6ff", fg: "#3b82f6" },
    orange: { bg: "#fff7ed", fg: "#fb923c" },
  };

  return (
    <div className="app-root">
      {/* HERO / CAROUSEL */}
      <section className="hero-section" id="home">
        <div className="carousel-wrapper">
          {carouselData.map((slide, idx) => (
            <div
              key={slide.id}
              className={`carousel-slide ${
                idx === currentSlide ? "active" : ""
              }`}
              style={{ backgroundImage: `url("${slide.image}")` }}
              aria-hidden={idx !== currentSlide}
            >
              <div className="carousel-overlay" />
            </div>
          ))}

          <div className="carousel-content">
            <h1 className="carousel-title">
              {carouselData[currentSlide].title}
            </h1>
            <p className="carousel-desc">
              {carouselData[currentSlide].description}
            </p>
            <div className="carousel-actions">
              <button
                className="btn-primary"
                onClick={() => navigate("/about")}
              >
                About Us
              </button>
            </div>
          </div>

          <button className="carousel-control left" onClick={prevSlide}>
            <ChevronLeft />
          </button>
          <button className="carousel-control right" onClick={nextSlide}>
            <ChevronRight />
          </button>

          <div className="carousel-indicators">
            {carouselData.map((s, i) => (
              <button
                key={s.id}
                className={`indicator ${i === currentSlide ? "active" : ""}`}
                onClick={() => setCurrentSlide(i)}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>



<section className="who-we-are" id="about">
  <div className="container">
    <div className="who-header">
      <h2>Who We Are</h2>
      <p>
        India’s premier concrete pole manufacturer with decades of expertise in
        infrastructure solutions.
      </p>
    </div>

    <div className="who-content">
      {/* Text */}
      <div className="who-text">
        <p>
          Established in <strong>2014</strong>, we have emerged as India’s
          leading manufacturer of precision-engineered concrete poles. With over
          one decade of experience, we specialize in designing and manufacturing
          high-quality concrete poles for <strong>power distribution</strong>,
          telecommunications, and infrastructure applications.
        </p>
        <p>
          Our state-of-the-art facilities use the latest technology and
          automation, ensuring consistent quality and durability in every
          product.
        </p>
      </div>

      {/* Stats */}
      <div className="who-stats">
        <div className="stat-card">
          <div className="stat-icon">🏭</div>
          <h3>30+</h3>
          <p>Years Experience</p>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🎯</div>
          <h3>50K+</h3>
          <p>Poles Manufactured</p>
        </div>
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <h3>25+</h3>
          <p>Clients</p>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⭐</div>
          <h3>99.8%</h3>
          <p>Quality</p>
        </div>
      </div>
    </div>
  </div>
</section>

 {/* PRODUCTION PROCESS */}
<section className="section process">
  <div className="container">
    <div className="section-head">
      <h2>Our Production Process</h2>
      <p className="sub">
        Advanced manufacturing technology ensuring consistent quality and
        superior durability
      </p>
    </div>

    <div className="process-grid">
      {processSteps.map((it, i) => {
        const Icon = it.icon;
        return (
          <div key={i} className="process-card">
            <div className="process-number">{i + 1}</div>
            <div className="process-icon-wrap">
              <Icon />
            </div>
            <h4 className="process-title">{it.step}</h4>
            <p className="muted">{it.desc}</p>
          </div>
        );
      })}
    </div>

    {/* Learn More Button */}
    <div style={{ textAlign: "center", marginTop: "3rem" }}>
      <a href="#more" className="learn-btn">
        Learn More
      </a>
    </div>
  </div>
</section>


      {/* PRODUCTS SECTION */}
      <section className="products" id="products">
        <div className="container">
          <div className="section-head">
            <h2>Our Concrete Pole Solutions</h2>
            <p className="sub">
              Comprehensive range of concrete poles engineered for diverse
              applications
            </p>
          </div>

          <div className="products-grid">
            {productsData.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.id} className="product-card">
                  <div
                    className="product-icon"
                    style={{ background: item.color + "20", color: item.color }}
                  >
                    <Icon size={28} />
                  </div>

                  <div className="product-info">
                    <h3>{item.title}</h3>
                    <p className="muted">{item.description}</p>
                  </div>

                  <div className="product-meta">
                    <div className="meta-item">
                      <div className="meta-title">{item.heightRange}</div>
                      <div className="meta-sub">Height Range</div>
                    </div>
                    <div className="meta-item">
                      <div className="meta-title">{item.grade}</div>
                      <div className="meta-sub">Specification</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Main Learn More button below all cards */}
          <div className="products-footer">
            <button
              className="btn-primary"
              onClick={() => navigate("/products")}
            >
              Learn More About Our Solutions →
            </button>
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section id="clients" className="clients">
        <div className="container">
          <div className="clients-header">
            <h2>Our Esteemed Clients</h2>
            <p>Trusted partners across multiple industry sectors</p>
          </div>

          <div className="clients-grid">
            {[
              {
                name: "ABC Power Ltd.",
                description: "Leading power distribution company",
                category: "Energy",
                location: "Delhi",
                projects: "12+",
              },
              {
                name: "XYZ Telecom",
                description: "Major telecom infrastructure provider",
                category: "Telecom",
                location: "Mumbai",
                projects: "8+",
              },
              {
                name: "LMN Infra",
                description: "Specialists in urban infrastructure",
                category: "Construction",
                location: "Hyderabad",
                projects: "15+",
              },
              {
                name: "PQR Lighting",
                description: "Smart street lighting solutions",
                category: "Lighting",
                location: "Bangalore",
                projects: "10+",
              },
            ].map((client, index) => (
              <div key={index} className="client-card">
                <div className="client-top">
                  <h3>{client.name}</h3>
                  <p className="desc">{client.description}</p>
                </div>
                <div className="client-info">
                  <p>
                    <strong>Category:</strong> {client.category}
                  </p>
                  <p>
                    <strong>Location:</strong> {client.location}
                  </p>
                  <p>
                    <strong>Projects:</strong> {client.projects}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="clients-btn">
            <button className="btn" onClick={() => navigate("/about")}>
              Learn More →
            </button>
          </div>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="section overview">
        <div className="container overview-grid">
          <div className="overview-card">
            <div className="overview-head">
              <Users />
              <div>
                <h3>Our Management</h3>
                <div className="muted">
                  Industry veterans driving our vision and growth
                </div>
              </div>
            </div>
            <div className="leader-list">
              <div className="leader">
                <div className="leader-avatar">MS</div>
                <div>
                  <div className="leader-name">Mr.Chittiprolu Ravi Kumar</div>
                  <div className="muted">Founder & Managing Director</div>
                  <div className="muted small">
                    10+ years of experience in this Industry
                  </div>
                </div>
              </div>

              <div className="leader">
                <div className="leader-avatar leader-green">RS</div>
                <div>
                  <div className="leader-name">Mrs. Ritu Sharma</div>
                  <div className="muted">Director - Operations</div>
                  <div className="muted small">
                    Operations excellence and manufacturing process optimization
                    expert
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="overview-card">
            <div className="overview-head">
              <MapPin />
              <div>
                <h3>Manufacturing Locations</h3>
                <div className="muted">
                  Strategically located facilities across India
                </div>
              </div>
            </div>

            <div className="location-list">
              <div className="location">
                <MapPin className="location-icon" />
                <div>
                  <div className="location-name">Alagadapa(v), Miryalaguda(M), Telangana</div>
                  <div className="muted small">
                    25K tons/year • Telangana
                  </div>
                </div>
              </div>
              <div className="location">
                <MapPin className="location-icon" />
                <div>
                  <div className="location-name">Duddukuru(v), Devarapalli(M), Andhra Pradesh</div>
                  <div className="muted small">
                    20K tons/year • Andhra Pradesh
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
