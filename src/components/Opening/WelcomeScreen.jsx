
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles,
  Heart,
  ArrowRight,
  CalendarDays,
  MapPin,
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

  const { groom, bride, invitation, wedding } = weddingData;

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

        {/* Background ornaments */}
        <div className="mandala mandala-one">✺</div>
        <div className="mandala mandala-two">✺</div>

        {/* Invitation frame */}
        <div className="welcome-frame">
          <span className="frame-corner frame-top-left" />
          <span className="frame-corner frame-top-right" />
          <span className="frame-corner frame-bottom-left" />
          <span className="frame-corner frame-bottom-right" />
        </div>

        {/* Main invitation content */}
        <motion.div
          className="welcome-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3, delay: 0.4 }}
        >
          <div className="top-ornament">
            <span />
            <Sparkles size={18} strokeWidth={1.3} />
            <span />
          </div>

          <p className="welcome-eyebrow">
            {invitation.heading}
          </p>

          {/* Couple initials */}
          <div className="welcome-monogram">
            <span>{groom.name.charAt(0)}</span>
            <Heart className="monogram-heart" size={17} />
            <span>{bride.name.charAt(0)}</span>
          </div>

          {/* Couple names */}
          <h1 className="welcome-names">
            <span className="welcome-name">{groom.name}</span>

            <span className="ampersand">&</span>

            <span className="welcome-name">{bride.name}</span>
          </h1>

          <div className="gold-divider">
            <span />
            <Sparkles size={15} strokeWidth={1.3} />
            <span />
          </div>

          <p className="welcome-subtitle">
            {invitation.subtitle}
          </p>

          <p className="welcome-description">
            {invitation.message}
          </p>

          {/* Wedding date and venue */}
          <div className="welcome-details">
            {wedding.displayDate && (
              <div className="welcome-detail">
                <CalendarDays size={15} />
                <span>{wedding.displayDate}</span>
              </div>
            )}

            {wedding.venue && (
              <div className="welcome-detail">
                <MapPin size={15} />
                <span>
                  {wedding.venue}
                  {wedding.location ? `, ${wedding.location}` : ""}
                </span>
              </div>
            )}
          </div>

          {/* Open invitation */}
          <button
            type="button"
            className="open-invitation-button"
            onClick={handleOpen}
            disabled={opening}
          >
            <span>{invitation.buttonText}</span>
            <ArrowRight size={17} strokeWidth={1.5} />
          </button>

          <p className="welcome-footer">
            A CELEBRATION OF LOVE & FOREVER
          </p>
        </motion.div>

        {/* Royal curtains */}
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

        {/* Opening transition */}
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
