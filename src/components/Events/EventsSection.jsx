import { useEffect } from "react";
import { motion } from "motion/react";
import { CalendarDays, Clock3, MapPin, Navigation } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { weddingData } from "../../data/weddingData";
import "./EventsSection.css";

gsap.registerPlugin(ScrollTrigger);

function formatGoogleDate(dateString) {
  return new Date(dateString).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function addToCalendar(event) {
  const start = formatGoogleDate(event.date);
  const end = formatGoogleDate(event.endDate);

  const details = encodeURIComponent(event.description);
  const location = encodeURIComponent(
    `${event.venue}, ${event.address}`
  );

  const url =
    `https://calendar.google.com/calendar/render?action=TEMPLATE` +
    `&text=${encodeURIComponent(event.name)}` +
    `&dates=${start}/${end}` +
    `&details=${details}` +
    `&location=${location}`;

  window.open(url, "_blank", "noopener,noreferrer");
}

function getDirections(event) {
  const destination = encodeURIComponent(
    `${event.venue}, ${event.address}`
  );

  window.open(
    `https://www.google.com/maps/search/?api=1&query=${destination}`,
    "_blank",
    "noopener,noreferrer"
  );
}

function EventCard({ event, index }) {
  return (
    <motion.article
      className="event-card"
      initial={{ opacity: 0, y: 55 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.8,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="event-card-top">
        <span className="event-symbol">{event.symbol}</span>
        <span className="event-number">
          EVENT 0{index + 1}
        </span>
      </div>

      <div className="event-card-heading">
        <span className="event-subtitle">{event.subtitle}</span>
        <h3>{event.name}</h3>
        <p>{event.description}</p>
      </div>

      <div className="event-divider" />

      <div className="event-details">
        <div className="event-detail">
          <CalendarDays size={17} />
          <div>
            <span>DATE</span>
            <strong>{event.displayDate}</strong>
            <small>{event.day}</small>
          </div>
        </div>

        <div className="event-detail">
          <Clock3 size={17} />
          <div>
            <span>TIME</span>
            <strong>{event.time}</strong>
          </div>
        </div>

        <div className="event-detail">
          <MapPin size={17} />
          <div>
            <span>VENUE</span>
            <strong>{event.venue}</strong>
            <small>{event.address}</small>
          </div>
        </div>
      </div>

      <div className="event-card-actions">
        <button
          type="button"
          className="event-action primary"
          onClick={() => addToCalendar(event)}
        >
          <CalendarDays size={15} />
          Add to Calendar
        </button>

        <button
          type="button"
          className="event-action secondary"
          onClick={() => getDirections(event)}
        >
          <Navigation size={15} />
          Directions
        </button>
      </div>

      <span className="event-card-corner top-left" />
      <span className="event-card-corner top-right" />
      <span className="event-card-corner bottom-left" />
      <span className="event-card-corner bottom-right" />
    </motion.article>
  );
}

export default function EventsSection() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".events-heading > *", {
        y: 45,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".events-heading",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".events-bottom-note", {
        y: 25,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: ".events-bottom-note",
          start: "top 90%",
          once: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="events-section" id="events">
      <div className="events-background-ornament">✺</div>

      <div className="events-container">
        <div className="events-heading">
          <span className="section-eyebrow">
            {weddingData.events.eyebrow}
          </span>

          <span className="events-heading-symbol">❖</span>

          <h2>{weddingData.events.title}</h2>

          <p>{weddingData.events.description}</p>

          <div className="events-heading-line">
            <span />
            <i>✦</i>
            <span />
          </div>
        </div>

        <div className="events-grid">
          {weddingData.events.items.map((event, index) => (
            <EventCard
              key={event.id}
              event={event}
              index={index}
            />
          ))}
        </div>

        <div className="events-bottom-note">
          <span>✧</span>
          <p>
            Your presence will make our celebrations even more special.
          </p>
          <span>✧</span>
        </div>
      </div>
    </section>
  );
}