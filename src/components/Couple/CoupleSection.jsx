
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Heart, Sparkles } from "lucide-react";

import { weddingData } from "../../data/weddingData";
import "./CoupleSection.css";

gsap.registerPlugin(ScrollTrigger);

function CoupleCard({ person, role, index }) {
  return (
    <div className={`couple-card couple-card-${index}`}>
      <div className="couple-photo-frame heart-photo-frame">

        <div className="couple-photo-inner heart-photo-inner">
          <img
            src={person.image}
            alt={person.fullName}
          />

          <div className="couple-photo-overlay" />

          <div className="couple-photo-monogram">
            {person.initial}
          </div>
        </div>

        {/* Animated golden heart outline */}
        <svg
          className="heart-outline-animation"
          viewBox="0 0 100 90"
          aria-hidden="true"
        >
          <path
            className="heart-outline-track"
            d="M50 84 C42 77 7 53 7 28 C7 12 19 4 32 4 C41 4 47 10 50 18 C53 10 59 4 68 4 C81 4 93 12 93 28 C93 53 58 77 50 84 Z"
          />

          <path
            className="heart-outline-runner"
            d="M50 84 C42 77 7 53 7 28 C7 12 19 4 32 4 C41 4 47 10 50 18 C53 10 59 4 68 4 C81 4 93 12 93 28 C93 53 58 77 50 84 Z"
          />
        </svg>

      </div>

      {/* Couple details */}
      <div className="couple-card-content">
        <span className="couple-role">{role}</span>

        <h3>{person.fullName}</h3>

        <div className="couple-name-divider">
          <span />
          <Heart size={14} strokeWidth={1.5} />
          <span />
        </div>

        <p>{person.description}</p>
      </div>
    </div>
  );
}

export default function CoupleSection() {
  const sectionRef = useRef(null);

  const { groom, bride } = weddingData;

  useEffect(() => {
    const ctx = gsap.context(() => {

      gsap.from(".couple-section-heading > *", {
        y: 25,
        opacity: 0,
        stagger: 0.15,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".couple-section-heading",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".couple-card", {
        y: 55,
        opacity: 0,
        stagger: 0.2,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".couple-cards",
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".couple-middle-heart", {
        scale: 0.5,
        opacity: 0,
        duration: 1,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: ".couple-cards",
          start: "top 82%",
          once: true,
        },
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="couple"
      ref={sectionRef}
      className="couple-section"
    >
      <div className="couple-section-background" />

      <div className="couple-section-inner">

        {/* Section heading */}
        <div className="couple-section-heading">

          <div className="section-eyebrow">
            <Sparkles size={14} strokeWidth={1.4} />
            TWO SOULS, ONE JOURNEY
            <Sparkles size={14} strokeWidth={1.4} />
          </div>

          <h2>
            Meet The <span>Couple</span>
          </h2>

          <p>
            Two beautiful souls brought together by love,
            blessings and destiny.
          </p>

          <div className="royal-divider">
            <span />
            <span>✧</span>
            <span />
          </div>

        </div>

        {/* Couple cards */}
        <div className="couple-cards">

          <CoupleCard
            person={groom}
            role="THE GROOM"
            index={1}
          />

          <div className="couple-middle-heart">
            <Heart size={30} strokeWidth={1.2} />
            <span>FOREVER</span>
          </div>

          <CoupleCard
            person={bride}
            role="THE BRIDE"
            index={2}
          />

        </div>

        {/* Bottom note */}
        <div className="couple-bottom-note">
          <span>✧</span>
          A NEW CHAPTER BEGINS
          <span>✧</span>
        </div>

      </div>
    </section>
  );
}
