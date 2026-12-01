import { useEffect } from "react";
import { motion } from "motion/react";
import {
  MapPin,
  Navigation,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { weddingData } from "../../data/weddingData";
import "./VenueSection.css";

gsap.registerPlugin(ScrollTrigger);

export default function VenueSection() {
  const venue = weddingData.venue;

  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    venue.mapQuery
  )}&output=embed`;

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    venue.mapQuery
  )}`;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".venue-copy > *", {
        y: 35,
        opacity: 0,
        duration: 0.9,
        stagger: 0.13,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".venue-copy",
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".venue-map-wrapper", {
        y: 45,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".venue-map-wrapper",
          start: "top 85%",
          once: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="venue-section" id="venue">
      <div className="venue-container">
        <div className="venue-heading">
          <span className="section-eyebrow">
            {venue.eyebrow}
          </span>
          <span className="venue-heading-symbol">❖</span>
          <h2>{venue.title}</h2>
        </div>

        <div className="venue-main">
          <motion.div
            className="venue-image"
            initial={{ opacity: 0, scale: 1.04 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1 }}
          >
            <img src={venue.image} alt={venue.name} />
            <div className="venue-image-overlay" />
            <span className="venue-image-caption">
              A royal celebration awaits
            </span>
          </motion.div>

          <div className="venue-copy">
            <span className="venue-small-label">
              <Sparkles size={14} />
              THE CELEBRATION
            </span>

            <h3>{venue.name}</h3>

            <div className="venue-address">
              <MapPin size={20} />
              <span>{venue.address}</span>
            </div>

            <p className="venue-description">
              {venue.description}
            </p>

            <div className="venue-highlights">
              {venue.highlights.map((item) => (
                <div className="venue-highlight" key={item}>
                  <span>✦</span>
                  {item}
                </div>
              ))}
            </div>

            <a
              className="venue-directions-button"
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Navigation size={17} />
              Get Directions
              <ExternalLink size={14} />
            </a>
          </div>
        </div>

        <div className="venue-map-heading">
          <span className="section-eyebrow">
            FIND YOUR WAY TO THE CELEBRATION
          </span>
          <h3>Locate the Venue</h3>
        </div>

        <div className="venue-map-wrapper">
          <iframe
            title={`Map showing ${venue.name}`}
            src={mapUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <div className="venue-map-footer">
            <div>
              <MapPin size={18} />
              <span>{venue.name}, {venue.address}</span>
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open Map <ExternalLink size={14} />
            </a>
          </div>
        </div>

        <div className="venue-footer-note">
          <span>✧</span>
          <p>We can't wait to celebrate with you.</p>
          <span>✧</span>
        </div>
      </div>
    </section>
  );
}