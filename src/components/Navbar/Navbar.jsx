
import { useState } from "react";
import { Menu, X, Heart } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

import { weddingData } from "../../data/weddingData";
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const handleNavigate = (event, href) => {
    event.preventDefault();
    closeMenu();

    const target = document.querySelector(href);

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const { groom, bride, navigation } = weddingData;

  return (
    <motion.header
      className="royal-navbar"
      initial={{ opacity: 0, y: -40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.3 }}
    >
      <div className="navbar-inner">

        {/* Logo */}
        <a
          href="#home"
          className="navbar-logo"
          onClick={(e) => handleNavigate(e, "#home")}
        >
          <span className="navbar-monogram">
            {groom.initial}
            <Heart size={11} />
            {bride.initial}
          </span>

          <span className="navbar-logo-text">
            {groom.name}
            <small>&</small>
            {bride.name}
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="desktop-navigation">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) =>
                handleNavigate(e, item.href)
              }
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* RSVP */}
        <a
          href="#rsvp"
          className="navbar-rsvp"
          onClick={(e) => handleNavigate(e, "#rsvp")}
        >
          RSVP
          <span>✧</span>
        </a>

        {/* Mobile Menu Toggle */}
        <button
          className="mobile-menu-button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4 }}
          >
            {navigation.map((item, index) => (
              <motion.a
                key={item.href}
                href={item.href}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  delay: index * 0.08,
                }}
                onClick={(e) =>
                  handleNavigate(e, item.href)
                }
              >
                {item.label}
              </motion.a>
            ))}

            <a
              href="#rsvp"
              onClick={(e) => handleNavigate(e, "#rsvp")}
              className="mobile-rsvp"
            >
              Confirm Your Presence
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
