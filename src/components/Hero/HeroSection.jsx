
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, Sparkles, MapPin, CalendarDays } from "lucide-react";

import { weddingData } from "../../data/weddingData";
import "./HeroSection.css";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const heroRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);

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
          y: 30,
          opacity: 0,
          duration: 1,
        })
        .from(
          ".hero-heading",
          {
            y: 55,
            opacity: 0,
            duration: 1.2,
          },
          "-=0.5"
        )
        .from(
          ".hero-couple-names",
          {
            scale: 0.88,
            opacity: 0,
            duration: 1.3,
          },
          "-=0.6"
        )
        .from(
          ".hero-description",
          {
            y: 25,
            opacity: 0,
            duration: 0.9,
          },
          "-=0.6"
        )
        .from(
          ".hero-details",
          {
            y: 20,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.4"
        )
        .from(
          ".hero-scroll",
          {
            opacity: 0,
            duration: 0.8,
          },
          "-=0.2"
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
    const target = document.querySelector("#story");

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
      {/* Background */}
      <div
        ref={imageRef}
        className="hero-background"
      />

      <div className="hero-overlay" />

      {/* Decorative elements */}
      <div className="hero-mandala hero-mandala-left">
        ✺
      </div>

      <div className="hero-mandala hero-mandala-right">
        ✺
      </div>

      <div className="hero-frame">
        <span className="frame-corner top-left" />
        <span className="frame-corner top-right" />
        <span className="frame-corner bottom-left" />
        <span className="frame-corner bottom-right" />
      </div>

      {/* Hero content */}
      <div
        ref={contentRef}
        className="hero-content"
      >
        <div className="hero-eyebrow">
          <span />
          <Sparkles size={15} />
          {hero.eyebrow}
          <Sparkles size={15} />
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
            <CalendarDays size={17} />

            <div>
              <span>THE WEDDING DAY</span>
              <strong>{wedding.displayDate}</strong>
            </div>
          </div>

          <div className="hero-detail-separator" />

          <div className="hero-detail-item">
            <MapPin size={17} />

            <div>
              <span>CELEBRATION VENUE</span>
              <strong>{wedding.location}</strong>
            </div>
          </div>
        </div>

        <button
          className="hero-scroll"
          onClick={scrollToNext}
        >
          <span>SCROLL TO EXPLORE</span>

          <ArrowDown size={16} />
        </button>
      </div>
    </section>
  );
}
