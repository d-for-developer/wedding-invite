
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles,
  Heart,
  ArrowRight,
} from "lucide-react";

import { weddingData } from "../../data/weddingData";
import "./WelcomeScreen.css";

const particles = Array.from({ length: 35 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 13) % 100}%`,
  delay: `${(i % 9) * 0.7}s`,
  duration: `${7 + (i % 7)}s`,
  size: `${2 + (i % 3)}px`,
}));

export default function WelcomeScreen({ onEnter }) {
  const [opening, setOpening] = useState(false);

  const { groom, bride, invitation } = weddingData;

  const handleOpen = () => {
    if (opening) return;

    setOpening(true);

    window.setTimeout(() => {
      onEnter();
    }, 1900);
  };

  return (
    <AnimatePresence>
      <motion.section
        className={`welcome-screen ${opening ? "is-opening" : ""}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Background */}
        <div className="welcome-background" />

        {/* Golden particles */}
        <div className="particles-container">
          {particles.map((particle) => (
            <span
              key={particle.id}
              className="gold-particle"
              style={{
                left: particle.left,
                animationDelay: particle.delay,
                animationDuration: particle.duration,
                width: particle.size,
                height: particle.size,
              }}
            />
          ))}
        </div>

        {/* Decorative mandala */}
        <div className="mandala mandala-one">✺</div>
        <div className="mandala mandala-two">✺</div>

        {/* Main invitation content */}
        <motion.div
          className="welcome-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3, delay: 0.4 }}
        >
          <div className="top-ornament">
            <span />
            <Sparkles size={19} />
            <span />
          </div>

          <p className="welcome-eyebrow">
            {invitation.heading}
          </p>

          <div className="welcome-monogram">
            <span>{groom.name.charAt(0)}</span>
            <Heart className="monogram-heart" size={22} />
            <span>{bride.name.charAt(0)}</span>
          </div>

          <h1 className="welcome-names">
            {groom.name}
            <span className="ampersand">&</span>
            {bride.name}
          </h1>

          <div className="gold-divider">
            <span />
            <Sparkles size={15} />
            <span />
          </div>

          <p className="welcome-description">
            {invitation.message}
          </p>

          <p className="welcome-subtitle">
            {invitation.subtitle}
          </p>

          <button
            className="open-invitation-button"
            onClick={handleOpen}
            disabled={opening}
          >
            <span>{invitation.buttonText}</span>
            <ArrowRight size={17} />
          </button>

          <p className="welcome-footer">
            A CELEBRATION OF LOVE & FOREVER
          </p>
        </motion.div>

        {/* Left and right curtains */}
        <div className="curtains">
          <div className="curtain curtain-left">
            <div className="curtain-pattern" />
            <div className="curtain-border" />
          </div>

          <div className="curtain curtain-right">
            <div className="curtain-pattern" />
            <div className="curtain-border" />
          </div>
        </div>

        {/* Opening overlay */}
        {opening && (
          <motion.div
            className="opening-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
          />
        )}
      </motion.section>
    </AnimatePresence>
  );
}
