
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles } from "lucide-react";

import { weddingData } from "../../data/weddingData";
import "./Countdown.css";

gsap.registerPlugin(ScrollTrigger);

function calculateTime(targetDate) {
    const difference = Math.max(
        0,
        new Date(targetDate).getTime() - Date.now()
    );

    return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor(
            (difference / (1000 * 60 * 60)) % 24
        ),
        minutes: Math.floor(
            (difference / (1000 * 60)) % 60
        ),
        seconds: Math.floor(
            (difference / 1000) % 60
        ),
        completed: difference === 0,
    };
}

const units = [
    { key: "days", label: "DAYS" },
    { key: "hours", label: "HOURS" },
    { key: "minutes", label: "MINUTES" },
    { key: "seconds", label: "SECONDS" },
];

export default function Countdown() {
    const sectionRef = useRef(null);

    const [time, setTime] = useState(() =>
        calculateTime(weddingData.wedding.date)
    );

    useEffect(() => {
        const timer = window.setInterval(() => {
            setTime(calculateTime(weddingData.wedding.date));
        }, 1000);

        return () => window.clearInterval(timer);
    }, []);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".countdown-heading > *", {
                y: 30,
                opacity: 0,
                stagger: 0.2,
                duration: 1,
                scrollTrigger: {
                    trigger: ".countdown-heading",
                    start: "top 80%",
                    once: true,
                },
            });

            gsap.from(".countdown-box", {
                y: 60,
                opacity: 0,
                stagger: 0.15,
                duration: 1,
                ease: "back.out(1.4)",
                scrollTrigger: {
                    trigger: ".countdown-units",
                    start: "top 80%",
                    once: true,
                },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="countdown-section"
            id="countdown"
        >
            <div className="countdown-background" />

            <div className="countdown-decoration countdown-decoration-left">
                ✺
            </div>

            <div className="countdown-decoration countdown-decoration-right">
                ✺
            </div>

            <div className="countdown-content">

                <div className="countdown-heading">
                    <div className="section-eyebrow">
                        <Sparkles size={15} />
                        THE BIG DAY IS APPROACHING
                        <Sparkles size={15} />
                    </div>

                    <h2>
                        Counting Down To
                        <span> Forever</span>
                    </h2>

                    <p>
                        Every second brings us closer to our
                        beautiful beginning.
                    </p>
                </div>

                <div className="countdown-units">
                    {units.map((unit, index) => (
                        <div
                            className="countdown-unit"
                            key={unit.key}
                        >
                            <div className="countdown-box">
                                <div
                                    className="countdown-number"
                                    key={time[unit.key]}
                                >                  {String(time[unit.key]).padStart(2, "0")}
                                </div>

                                <div className="countdown-unit-label">
                                    {unit.label}
                                </div>

                                <span className="countdown-box-corner top-left" />
                                <span className="countdown-box-corner top-right" />
                                <span className="countdown-box-corner bottom-left" />
                                <span className="countdown-box-corner bottom-right" />
                            </div>

                            {index !== units.length - 1 && (
                                <span className="countdown-colon">:</span>
                            )}
                        </div>
                    ))}
                </div>

                <div className="countdown-date">
                    <span />
                    {weddingData.wedding.displayDate}
                    <span />
                </div>

                {time.completed && (
                    <p className="countdown-completed">
                        The celebration has begun!
                    </p>
                )}
            </div>
        </section>
    );
}
