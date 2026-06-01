import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import "./AboutUs.css"; // import the separate CSS file

export default function AboutUs() {
  // Smooth counter hook
  function useCount(targetValue, start = true, duration = 1400) {
    const [value, setValue] = useState(0);
    useEffect(() => {
      if (!start) return;
      let raf;
      const t0 = performance.now();
      const step = (t) => {
        const elapsed = t - t0;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(Math.floor(eased * targetValue));
        if (progress < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
      return () => cancelAnimationFrame(raf);
    }, [targetValue, start, duration]);
    return value;
  }

  // start counters only when in view
  const countersRef = useRef(null);
  const [countersInView, setCountersInView] = useState(false);
  useEffect(() => {
    const el = countersRef.current;
    if (!el) {
      setCountersInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setCountersInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const sales = useCount(1200, countersInView, 1600);
  const projects = useCount(350, countersInView, 1600);
  const clients = useCount(85, countersInView, 1600);

  const journey = [
    { year: "2005", event: "Company Founded", img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=60" },
    { year: "2010", event: "First Major Project Completed", img: "https://images.unsplash.com/photo-1504805572947-34fad45aed93?auto=format&fit=crop&w=900&q=60" },
    { year: "2015", event: "Expanded to Multiple Cities", img: "https://images.unsplash.com/photo-1497493292307-31c376b6e479?auto=format&fit=crop&w=900&q=60" },
    { year: "2020", event: "Reached 1000+ Sales", img: "https://images.unsplash.com/photo-1542831371-d531d36971e6?auto=format&fit=crop&w=900&q=60" },
    { year: "2025", event: "Leading Infrastructure Solutions Provider", img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=60" }
  ];

  const clientsList = [
    { name: "ABC Power Ltd.", description: "Leading power distribution company", category: "Energy", location: "Delhi", projects: "12+", logo: "🔌" },
    { name: "XYZ Telecom", description: "Major telecom infrastructure provider", category: "Telecom", location: "Mumbai", projects: "8+", logo: "📡" },
    { name: "LMN Infra", description: "Specialists in urban infrastructure", category: "Construction", location: "Hyderabad", projects: "15+", logo: "🏗️" },
    { name: "PQR Lighting", description: "Smart street lighting solutions", category: "Lighting", location: "Bangalore", projects: "10+", logo: "💡" }
  ];

  const videoSrc = "https://www.w3schools.com/html/mov_bbb.mp4";

  return (
    <div className="ap-about">
      <main>
        {/* Hero Section */}
        <section className="ap-hero">
          <div className="ap-hero-left">
            <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              Building the backbone of modern cities —
              <span className="ap-gradient-title"> engineered concrete poles</span>
            </motion.h1>
            <motion.p className="ap-hero-sub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}>
              Reliable, durable and precision engineered poles for utilities, street lighting and telecom — designed for longevity and safe deployment.
            </motion.p>

            <div className="ap-counters" ref={countersRef}>
              <div className="counter"><div className="num">{sales}+</div><div className="lbl">Sales</div></div>
              <div className="counter"><div className="num">{projects}+</div><div className="lbl">Projects</div></div>
              <div className="counter"><div className="num">{clients}+</div><div className="lbl">Clients</div></div>
            </div>
          </div>

          <motion.div className="ap-hero-card" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="ap-hero-media">
              <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=60" alt="concrete poles production" />
            </div>
            <div className="ap-card-stats">
              <div className="ap-small-stat"><div className="num">ISO 9001</div><div className="lbl">Certified Quality</div></div>
              <div className="ap-small-stat"><div className="num">15+</div><div className="lbl">Years Experience</div></div>
              <div className="ap-small-stat"><div className="num">Nationwide</div><div className="lbl">Service Network</div></div>
            </div>
          </motion.div>
        </section>

        {/* Journey Timeline */}
        <section id="journey" className="ap-timeline">
          <div className="ap-timeline-header">
            <h2>Our Journey</h2>
            <p className="subtitle">Milestones that shaped our growth</p>
          </div>
          <div className="timeline-inner">
            {journey.map((item, i) => (
              <div key={i} className="timeline-item">
                {i % 2 === 0 ? (
                  <>
                    <div className="card"><div className="year">{item.year}</div><div className="event">{item.event}</div></div>
                    <div className="media"><img src={item.img} alt={item.event} /></div>
                  </>
                ) : (
                  <>
                    <div className="media"><img src={item.img} alt={item.event} /></div>
                    <div className="card"><div className="year">{item.year}</div><div className="event">{item.event}</div></div>
                  </>
                )}
                <div className="dot" />
              </div>
            ))}
          </div>
        </section>

        {/* Video Section */}
        <section className="ap-video-section">
          <div className="ap-video-block">
            <video src={videoSrc} controls playsInline muted loop preload="metadata" />
          </div>
          <div className="ap-video-copy">
            <h3>Inside our production floor</h3>
            <p>Watch a short walkthrough of our manufacturing and quality-assurance processes.</p>
          </div>
        </section>

        {/* Clients */}
        <section id="clients" className="ap-clients">
          <h2>Our Esteemed Clients</h2>
          <div className="clients-grid">
            {clientsList.map((c, idx) => (
              <motion.div key={idx} className="client-card" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.12 }}>
                <div className="client-icon">{c.logo}</div>
                <h4>{c.name}</h4>
                <p>{c.description}</p>
                <div className="client-info">{c.category} | {c.location} | {c.projects} Projects</div>
              </motion.div>
            ))}
          </div>
        </section>

        <div className="ap-spacer" />
      </main>
    </div>
  );
}
