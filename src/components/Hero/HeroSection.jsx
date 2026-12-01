
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  Sparkles,
  MapPin,
  CalendarDays,
} from "lucide-react";

import { weddingData } from "../../data/weddingData";
import "./HeroSection.css";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const heroRef = useRef(null);
  const imageRef = useRef(null);

  const { groom, bride, wedding, hero } = weddingData;

  useEffect(() => {
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      timeline
        .from(".hero-eyebrow", {
          y: 25,
          opacity: 0,
          duration: 0.9,
        })
        .from(
          ".hero-heading",
          {
            y: 35,
            opacity: 0,
            duration: 1,
          },
          "-=0.5"
        )
        .from(
          ".hero-couple-names",
          {
            scale: 0.92,
            opacity: 0,
            duration: 1.1,
          },
          "-=0.6"
        )
        .from(
          ".hero-divider",
          {
            scaleX: 0,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.6"
        )
        .from(
          ".hero-description",
          {
            y: 20,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.4"
        )
        .from(
          ".hero-details",
          {
            y: 18,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.4"
        )
        .from(
          ".hero-scroll",
          {
            opacity: 0,
            duration: 0.7,
          },
          "-=0.3"
        );

      gsap.to(imageRef.current, {
        scale: 1.13,
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".hero-mandala", {
        rotation: 25,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToNext = () => {
    const target = document.querySelector("#couple");

    target?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section
      ref={heroRef}
      id="home"
      className="hero-section"
    >
      {/* Background image */}
      <div
        ref={imageRef}
        className="hero-background"
      />

      {/* Dark overlay */}
      <div className="hero-overlay" />

      {/* Decorative mandalas */}
      <div className="hero-mandala hero-mandala-left">
        ✺
      </div>

      <div className="hero-mandala hero-mandala-right">
        ✺
      </div>

      {/* Gold corner ornaments - no connecting border */}
      <div className="hero-frame" aria-hidden="true">
        <span className="frame-corner top-left" />
        <span className="frame-corner top-right" />
        <span className="frame-corner bottom-left" />
        <span className="frame-corner bottom-right" />
      </div>

      {/* Hero content */}
      <div className="hero-content">
        <div className="hero-eyebrow">
          <span />
          <Sparkles size={15} strokeWidth={1.4} />
          {hero.eyebrow}
          <Sparkles size={15} strokeWidth={1.4} />
          <span />
        </div>

        <h1 className="hero-heading">
          {hero.heading}
          <br />
          <span>{hero.headingSecond}</span>
        </h1>

        <div className="hero-couple-names">
          <span>{groom.name}</span>

          <span className="hero-ampersand">
            &
          </span>

          <span>{bride.name}</span>
        </div>

        <div className="hero-divider">
          <span />
          <span className="hero-divider-icon">✧</span>
          <span />
        </div>

        <p className="hero-description">
          {hero.description}
        </p>

        {/* Wedding details */}
        <div className="hero-details">
          <div className="hero-detail-item">
            <CalendarDays size={18} strokeWidth={1.4} />

            <div>
              <span>THE WEDDING DAY</span>
              <strong>{wedding.displayDate}</strong>
            </div>
          </div>

          <div className="hero-detail-separator" />

          <div className="hero-detail-item">
            <MapPin size={18} strokeWidth={1.4} />

            <div>
              <span>CELEBRATION VENUE</span>
              <strong>{wedding.location}</strong>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <button
          type="button"
          className="hero-scroll"
          onClick={scrollToNext}
          aria-label="Scroll to explore the wedding website"
        >
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={16} />
        </button>
      </div>
    </section>
  );
}
