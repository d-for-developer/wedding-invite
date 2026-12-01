
import { useEffect, useState } from "react";

import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import WelcomeScreen from "./components/Opening/WelcomeScreen";
import GoldenCursor from "./components/Cursor/GoldenCursor";
import MainWeddingPage from "./pages/MainWeddingPage";
import BlessingsPage from "./pages/BlessingsPage";

import "./App.css";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const isBlessingsPage = window.location.pathname === "/blessings";

  const [entered, setEntered] = useState(isBlessingsPage);

  useEffect(() => {
    if (!entered || isBlessingsPage) return;

    // Initialize Lenis
    const lenis = new Lenis({
      duration: 1.3,
      smoothWheel: true,
      wheelMultiplier: 0.8,
      touchMultiplier: 1,
    });

    // Make Lenis accessible to Navbar
    window.__weddingLenis = lenis;

    // Synchronize Lenis with GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    // GSAP animation ticker
    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger after initialization
    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 500);

    return () => {
      window.clearTimeout(refreshTimer);

      gsap.ticker.remove(updateLenis);

      if (window.__weddingLenis === lenis) {
        delete window.__weddingLenis;
      }

      lenis.destroy();
    };
  }, [entered, isBlessingsPage]);

  if (isBlessingsPage) {
    return <BlessingsPage />;
  }

  return (
    <>
      <GoldenCursor />

      {!entered ? (
        <WelcomeScreen onEnter={() => setEntered(true)} />
      ) : (
        <MainWeddingPage />
      )}
    </>
  );
}
