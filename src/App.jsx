
import { useEffect, useState } from "react";

import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import WelcomeScreen from "./components/Opening/WelcomeScreen";
import GoldenCursor from "./components/Cursor/GoldenCursor";
import MainWeddingPage from "./pages/MainWeddingPage";
import BlessingsPage from "./pages/BlessingsPage";

import "./App.css";

// Register GSAP plugins once
gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [entered, setEntered] = useState(
    window.location.pathname === "/blessings"
  );


  useEffect(() => {
    if (!entered) return;

    // Initialize Lenis
    const lenis = new Lenis({
      duration: 1.3,
      smoothWheel: true,
      wheelMultiplier: 0.8,
      touchMultiplier: 1,
    });

    // Sync Lenis with GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    // GSAP animation ticker
    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);

    // Prevent GSAP lag smoothing conflicts
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger after page initialization
    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 500);

    // Cleanup
    return () => {
      window.clearTimeout(refreshTimer);

      gsap.ticker.remove(updateLenis);

      lenis.destroy();
    };
  }, [entered]);

  if (window.location.pathname === "/blessings") {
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
