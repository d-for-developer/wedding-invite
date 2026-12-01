
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Heart, Sparkles } from "lucide-react";

import { weddingData } from "../../data/weddingData";
import "./StorySection.css";

gsap.registerPlugin(ScrollTrigger);

export default function StorySection() {
  const sectionRef = useRef(null);

  const { story } = weddingData;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".story-heading > *", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".story-heading",
          start: "top 80%",
          once: true,
        },
      });

      gsap.to(".story-progress-line", {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: ".story-timeline",
          start: "top 70%",
          end: "bottom 75%",
          scrub: true,
        },
      });

      gsap.utils.toArray(".story-item").forEach((item) => {
        gsap.from(item, {
          opacity: 0,
          x: item.classList.contains("story-left") ? -60 : 60,
          y: 30,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 82%",
            once: true,
          },
        });
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="story-section"
    >
      <div className="story-heading">
        <div className="section-eyebrow">
          <Sparkles size={15} />
          {story.eyebrow}
          <Sparkles size={15} />
        </div>

        <h2>
          {story.title.split(" ")[0]}{" "}
          <span>{story.title.split(" ").slice(1).join(" ")}</span>
        </h2>

        <p>{story.description}</p>

        <div className="royal-divider">
          <span />
          <Heart size={17} />
          <span />
        </div>
      </div>

      <div className="story-timeline">
        <div className="story-base-line" />
        <div className="story-progress-line" />

        {story.milestones.map((item, index) => (
          <article
            key={`${item.year}-${item.title}`}
            className={`story-item ${
              index % 2 === 0
                ? "story-left"
                : "story-right"
            }`}
          >
            <div className="story-card">
              <span className="story-year">
                {item.year}
              </span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <div className="story-card-decoration">
                ✧
              </div>
            </div>

            <div className="story-node">
              <Heart size={15} />
            </div>
          </article>
        ))}
      </div>

      <div className="story-ending">
        <span>AND THE BEST CHAPTER IS YET TO COME</span>
        <Heart size={20} />
      </div>
    </section>
  );
}
