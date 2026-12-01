
import { useEffect, useRef } from "react";
import "./GoldenCursor.css";

export default function GoldenCursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (!finePointer.matches || reducedMotion.matches) return;

    document.documentElement.classList.add("has-custom-cursor");

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let frame;

    const move = (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform =
          `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      if (ringRef.current) {
        ringRef.current.style.transform =
          `translate3d(${ringX}px, ${ringY}px, 0)`;
      }

      frame = requestAnimationFrame(animate);
    };

    const handleHover = (event) => {
      const target = event.target;

      ringRef.current?.classList.toggle(
        "cursor-hover",
        Boolean(target.closest("button, a, [role='button']"))
      );
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", handleHover);

    frame = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", handleHover);
      cancelAnimationFrame(frame);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="gold-cursor-ring" />
      <div ref={dotRef} className="gold-cursor-dot" />
    </>
  );
}
