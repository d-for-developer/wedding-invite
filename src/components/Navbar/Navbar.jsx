
import { useEffect, useState } from "react";
import "./Navbar.css";

const navigationItems = [
  { label: "Home", href: "#home" },
  { label: "Couple", href: "#couple" },
  { label: "Our Story", href: "#story" },
  { label: "Events", href: "#events" },
  { label: "Gallery", href: "#gallery" },
  { label: "Venue", href: "#venue" },
  { label: "RSVP", href: "#rsvp" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");

  // Observe visible sections
  useEffect(() => {
    const sections = navigationItems
      .map((item) => document.querySelector(item.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        rootMargin: "-15% 0px -65% 0px",
        threshold: [0, 0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Smooth navigation using Lenis
  const handleNavigation = (event, href) => {
    event.preventDefault();

    const target = document.querySelector(href);

    if (!target) return;

    const sectionId = href.replace("#", "");

    setActiveSection(sectionId);

    const lenis = window.__weddingLenis;

    if (lenis) {
      lenis.scrollTo(target, {
        offset: href === "#events" ? 0 : -35,
        duration: 1.3,
      });
    } else {
      const targetPosition =
        target.getBoundingClientRect().top +
        window.scrollY -
        35;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <nav
      className="royal-navbar"
      aria-label="Wedding navigation"
    >
      <div className="royal-navbar-links">
        {navigationItems.map((item) => {
          const isActive =
            activeSection === item.href.replace("#", "");

          return (
            <a
              key={item.href}
              href={item.href}
              className={`royal-nav-link ${isActive ? "active" : ""
                }`}
              aria-current={isActive ? "location" : undefined}
              onClick={(event) =>
                handleNavigation(event, item.href)
              }
            >
              {item.label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
