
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
      <div className="couple-photo-frame">
        <div className="couple-photo-inner">
          <img
            src={person.image}
            alt={`${person.fullName} - ${role}`}
            loading="lazy"
          />

          <div className="couple-photo-overlay" />
        </div>

        <div className="couple-frame-corner corner-tl" />
        <div className="couple-frame-corner corner-tr" />
        <div className="couple-frame-corner corner-bl" />
        <div className="couple-frame-corner corner-br" />

        <div className="couple-photo-monogram">
          {person.initial}
        </div>
      </div>

      <div className="couple-card-content">
        <span className="couple-role">{role}</span>

        <h3>{person.fullName}</h3>

        <div className="couple-name-divider">
          <span />
          <Heart size={14} />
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
        y: 35,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".couple-section-heading",
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".couple-card", {
        y: 100,
        opacity: 0,
        stagger: 0.3,
        duration: 1.3,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".couple-cards",
          start: "top 75%",
          once: true,
        },
      });

      gsap.from(".couple-card-content", {
        y: 25,
        opacity: 0,
        duration: 1,
        delay: 0.4,
        stagger: 0.3,
        scrollTrigger: {
          trigger: ".couple-cards",
          start: "top 70%",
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

      <div className="couple-section-heading">
        <div className="section-eyebrow">
          <Sparkles size={15} />
          TWO SOULS, ONE JOURNEY
          <Sparkles size={15} />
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

      <div className="couple-cards">
        <CoupleCard
          person={groom}
          role="THE GROOM"
          index={1}
        />

        <div className="couple-middle-heart">
          <Heart size={34} />
          <span>FOREVER</span>
        </div>

        <CoupleCard
          person={bride}
          role="THE BRIDE"
          index={2}
        />
      </div>

      <div className="couple-bottom-note">
        <span>✧</span>
        A NEW CHAPTER BEGINS
        <span>✧</span>
      </div>
    </section>
  );
}
