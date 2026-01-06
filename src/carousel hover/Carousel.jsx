import React, { useState, useEffect } from "react";


// Import your images
import pubg from "../Carousel img/pubg.png";
import lord from "../Carousel img/lord.jpg";
import ring from "../Carousel img/ring.jpg";
import vallen from "../Carousel img/vallen.jpg";
import zombie from "../Carousel img/Zoombie.jpg";

export default function HoverCarousel() {
  const images = [pubg, lord, ring, vallen, zombie];
  const [current, setCurrent] = useState(0);
  const [hovering, setHovering] = useState(false);

  // Auto-slide when hovered
  useEffect(() => {
    let interval;
    if (hovering) {
      interval = setInterval(() => {
        setCurrent((prev) => (prev + 1) % images.length);
      }, 1500);
    }
    return () => clearInterval(interval);
  }, [hovering, images.length]);

  return (
    <div
      className="hover-carousel"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <img
        src={images[current]}
        alt="carousel"
        className="carousel-image"
      />

      <div className="dots">
        {images.map((_, i) => (
          <span
            key={i}
            className={`dot ${i === current ? "active" : ""}`}
            onClick={() => setCurrent(i)}
          ></span>
        ))}
      </div>
    </div>
  );
}
