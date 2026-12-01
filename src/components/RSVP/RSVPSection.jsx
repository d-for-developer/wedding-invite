
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Heart,
  Send,
  CheckCircle2,
  CalendarDays,
  Users,
  UserRound,
} from "lucide-react";

import { weddingData } from "../../data/weddingData";
import "./RSVPSection.css";

const initialForm = {
  name: "",
  relation: "",
  guestCount: "1",
  events: [],
  message: "",
};

const relationOptions = [
  "Family",
  "Relatives",
  "Friends",
  "Colleagues",
  "Other",
];

export default function RSVPSection() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const rsvp = weddingData.rsvp;

  const updateField = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
    setError("");
  };

  const toggleEvent = (eventName) => {
    setForm((previous) => ({
      ...previous,
      events: previous.events.includes(eventName)
        ? previous.events.filter((item) => item !== eventName)
        : [...previous.events, eventName],
    }));

    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.name.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (!form.relation) {
      setError("Please select your relation with the couple.");
      return;
    }

    if (form.events.length === 0) {
      setError("Please select at least one wedding event.");
      return;
    }

    // Temporary frontend submission.
    // Supabase integration will be added separately.
    console.log("Wedding RSVP:", {
      ...form,
      wedding: weddingData.wedding.displayDate,
      submittedAt: new Date().toISOString(),
    });

    setSubmitted(true);
  };

  return (
    <section className="rsvp-section" id="rsvp">
      <div className="rsvp-ornament rsvp-ornament-left">❋</div>
      <div className="rsvp-ornament rsvp-ornament-right">❋</div>

      <div className="rsvp-container">
        <div className="rsvp-heading">
          <span className="section-eyebrow">
            {rsvp.eyebrow}
          </span>

          <span className="rsvp-heading-symbol">♡</span>

          <h2>{rsvp.title}</h2>

          <p>{rsvp.description}</p>

          <div className="rsvp-divider">
            <span />
            <i>✦</i>
            <span />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              className="rsvp-success"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
            >
              <CheckCircle2 size={48} />

              <span className="section-eyebrow">
                RSVP RECEIVED
              </span>

              <h3>Thank You, {form.name}!</h3>

              <p>
                Your response means a lot to us.
                We look forward to celebrating these
                beautiful moments together.
              </p>

              <button
                type="button"
                className="rsvp-submit-button"
                onClick={() => {
                  setForm(initialForm);
                  setSubmitted(false);
                  setError("");
                }}
              >
                Submit Another Response
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              className="rsvp-form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
            >
              <div className="rsvp-form-intro">
                <Heart size={19} />
                <span>YOUR PRESENCE IS OUR PRESENT</span>
              </div>

              {/* NAME */}
              <div className="rsvp-field">
                <label htmlFor="rsvp-name">
                  <UserRound size={15} />
                  Your Name *
                </label>

                <input
                  id="rsvp-name"
                  type="text"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={(e) =>
                    updateField("name", e.target.value)
                  }
                  required
                />
              </div>

              {/* RELATION */}
              <div className="rsvp-field">
                <label htmlFor="rsvp-relation">
                  Relation with the Couple *
                </label>

                <select
                  id="rsvp-relation"
                  value={form.relation}
                  onChange={(e) =>
                    updateField("relation", e.target.value)
                  }
                  required
                >
                  <option value="" disabled>
                    Select your relation
                  </option>

                  {relationOptions.map((relation) => (
                    <option key={relation} value={relation}>
                      {relation}
                    </option>
                  ))}
                </select>
              </div>

              {/* NUMBER OF GUESTS */}
              <div className="rsvp-field">
                <label htmlFor="rsvp-guests">
                  <Users size={15} />
                  Number of Guests *
                </label>

                <select
                  id="rsvp-guests"
                  value={form.guestCount}
                  onChange={(e) =>
                    updateField("guestCount", e.target.value)
                  }
                >
                  {Array.from({ length: 10 }, (_, i) => i + 1).map(
                    (number) => (
                      <option key={number} value={number}>
                        {number} {number === 1 ? "Guest" : "Guests"}
                      </option>
                    )
                  )}
                </select>

                <span className="rsvp-field-hint">
                  Please include yourself in the total.
                </span>
              </div>

              {/* EVENTS */}
              <div className="rsvp-field">
                <label>
                  <CalendarDays size={15} />
                  Events You Will Attend *
                </label>

                <div className="rsvp-function-grid">
                  {rsvp.functions.map((eventName) => (
                    <label
                      key={eventName}
                      className={`rsvp-function-option ${
                        form.events.includes(eventName)
                          ? "selected"
                          : ""
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={form.events.includes(eventName)}
                        onChange={() => toggleEvent(eventName)}
                      />

                      <span className="rsvp-custom-checkbox">
                        ✓
                      </span>

                      {eventName}
                    </label>
                  ))}
                </div>
              </div>

              {/* MESSAGE */}
              <div className="rsvp-field">
                <label htmlFor="rsvp-message">
                  <Heart size={15} />
                  A Message with Love
                </label>

                <textarea
                  id="rsvp-message"
                  rows="4"
                  placeholder="Share your wishes, blessings or a lovely message..."
                  value={form.message}
                  onChange={(e) =>
                    updateField("message", e.target.value)
                  }
                />
              </div>

              {error && (
                <p className="rsvp-error" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="rsvp-submit-button"
              >
                <Send size={16} />
                Confirm Your Presence
              </button>

              <p className="rsvp-deadline">
                {rsvp.deadline}
              </p>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
