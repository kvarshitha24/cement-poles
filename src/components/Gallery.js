// GalleryCSR.jsx
import React, { useEffect, useRef, useState } from "react";
import "./Gallery.css";

/**
 * GalleryCSR.jsx
 * - Unsplash images used as placeholders (replace with your own later)
 * - Clean grid, captions, lightbox + testimonials
 */

const IMAGES = [
  // Production / Factory
  { src: "https://images.unsplash.com/photo-1508898578281-774ac4893a22?auto=format&fit=crop&w=1600&q=80", alt: "Casting yard", caption: "Casting yard — precision in every pole", tag: "Production" },
  { src: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80", alt: "Cranes lifting poles", caption: "Heavy lifts and site placement", tag: "Field" },
  { src: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80", alt: "Quality lab", caption: "Quality lab — tests & QA", tag: "Production" },

  // Field / Installation
  { src: "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1600&q=80", alt: "On-site installation", caption: "Poles installed at a rural project", tag: "Field" },
  { src: "https://images.unsplash.com/photo-1509395062183-67c5ad6faff9?auto=format&fit=crop&w=1600&q=80", alt: "Loading bay", caption: "Logistics and dispatch", tag: "Logistics" },

  // CSR / Festival distribution
  { src: "https://images.unsplash.com/photo-1573164713456-95c8b2d0b3f4?auto=format&fit=crop&w=1600&q=80", alt: "Community distribution", caption: "Festival clothing distribution to workers", tag: "CSR" },
  { src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1600&q=80", alt: "Community gathering", caption: "Community event with employees and families", tag: "CSR" },

  // Team & workshop
  { src: "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&w=1600&q=80", alt: "Workshop", caption: "Hands-on finishing and checks", tag: "Workshop" },
  { src: "https://images.unsplash.com/photo-1472457897821-70d3819a0e7f?auto=format&fit=crop&w=1600&q=80", alt: "Street lighting", caption: "Urban deployments & street lighting", tag: "Field" }
];

const TESTIMONIALS = [
  { quote: "Timely deliveries, reliable quality — they helped our site finish ahead of schedule.", name: "Ramesh K.", role: "Project Manager, GridWorks" },
  { quote: "Their team is considerate and the CSR programs genuinely support local workers.", name: "Priya S.", role: "Operations Lead, BharatInfra" },
  { quote: "Excellent coordination and consistent quality. Highly recommended.", name: "Ajay P.", role: "Site Engineer, UrbanBuild" }
];

const FALLBACK_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'><rect width='100%' height='100%' fill='#f2f2f2'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='#c0c0c0' font-family='Arial' font-size='20'>Image not available</text></svg>`
)}`;

export default function GalleryCSR({ images = IMAGES, testimonials = TESTIMONIALS }) {
  const [index, setIndex] = useState(null);   // null = closed
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [loaded, setLoaded] = useState({});   // track loaded images for subtle reveal
  const imgRef = useRef(null);
  const startX = useRef(null);

  useEffect(() => {
    function onKey(e) {
      if (index === null) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index]);

  // preload neighbors
  useEffect(() => {
    if (index === null) return;
    const nextIdx = (index + 1) % images.length;
    const prevIdx = (index - 1 + images.length) % images.length;
    new Image().src = images[nextIdx].src;
    new Image().src = images[prevIdx].src;
  }, [index, images]);

  // image error fallback
  function onImgError(e) {
    e.currentTarget.src = FALLBACK_SVG;
  }

  // Lightbox controls
  function open(i) {
    setIndex(i);
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }
  function close() {
    setIndex(null);
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }
  function next() {
    setIndex(i => (i + 1) % images.length);
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }
  function prev() {
    setIndex(i => (i - 1 + images.length) % images.length);
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }

  // simple swipe for lightbox (touch)
  const touchStartX = useRef(null);
  function onTouchStart(e) {
    touchStartX.current = e.touches?.[0]?.clientX ?? null;
  }
  function onTouchEnd(e) {
    if (touchStartX.current == null) return;
    const dx = e.changedTouches?.[0]?.clientX - touchStartX.current;
    if (dx > 60) prev();
    if (dx < -60) next();
    touchStartX.current = null;
  }

  // double-click to zoom (simple toggle)
  function onDoubleClick(ev) {
    if (!imgRef.current) return;
    setZoom(z => (z === 1 ? 2 : 1));
  }

  // reveal when image loads (for gentle animation)
  function onLoad(i) {
    setLoaded(l => ({ ...l, [i]: true }));
  }

  return (
    <div className="gc-root">
      <header className="gc-hero">
        <div className="gc-hero-inner">
          <h1>Our Work, Our People, Our Commitment</h1>
          <p className="gc-sub">Manufacturing, field deployment and community care — visual highlights across locations and festivals.</p>
        </div>
      </header>

      <section className="gc-gallery" aria-label="Project gallery">
        {images.map((img, i) => (
          <figure key={i} className={`gc-item ${loaded[i] ? "reveal" : ""}`}>
            <button className="gc-thumb" onClick={() => open(i)} aria-label={`Open ${img.caption || img.tag}`}>
              <img
                src={`${img.src}`}
                alt={img.alt || img.tag}
                loading="lazy"
                onLoad={() => onLoad(i)}
                onError={onImgError}
                draggable="false"
              />
            </button>
            <figcaption>
              <div className="gc-caption-top">{img.tag}</div>
              <div className="gc-caption-main">{img.caption}</div>
            </figcaption>
          </figure>
        ))}
      </section>

      {/* Lightbox modal */}
      {index !== null && (
        <div
          className="gc-modal"
          role="dialog"
          aria-modal="true"
          onClick={close}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className="gc-modal-inner" onClick={e => e.stopPropagation()}>
            <button className="gc-modal-close" onClick={close} aria-label="Close">✕</button>
            <button className="gc-modal-prev" onClick={prev} aria-label="Previous">‹</button>

            <div className="gc-modal-stage" onDoubleClick={onDoubleClick}>
              <img
                ref={imgRef}
                className={`gc-modal-image ${zoom > 1 ? "zoomed" : ""}`}
                src={images[index].src}
                alt={images[index].alt || images[index].tag}
                onError={onImgError}
                style={{ transform: `scale(${zoom}) translate(${pan.x}px, ${pan.y}px)` }}
                draggable="false"
              />
            </div>

            <button className="gc-modal-next" onClick={next} aria-label="Next">›</button>

            <div className="gc-modal-caption">
              <div className="gc-modal-title">{images[index].tag}</div>
              <div className="gc-modal-sub">{images[index].caption}</div>
              <div className="gc-modal-count">{index + 1} / {images.length}</div>
            </div>
          </div>
        </div>
      )}

      {/* Testimonials */}
      <section className="gc-testimonials" aria-label="Client testimonials">
        <div className="gc-test-inner">
          <h2>What clients & partners say</h2>
          <div className="gc-test-row">
            {testimonials.map((t, i) => (
              <blockquote key={i} className="gc-test-card">
                <p className="gc-quote">“{t.quote}”</p>
                <footer className="gc-quote-meta">
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
