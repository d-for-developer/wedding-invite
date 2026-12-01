
import { useState, useEffect } from "react";
import { Heart, Send, CheckCircle2, X } from "lucide-react";
import "./BlessingsPage.css";

export default function BlessingsPage() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        window.location.href = "/";
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);


  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !message.trim()) return;

    // Temporary frontend submission.
    // Database connection will be added later.
    console.log({
      name: name.trim(),
      message: message.trim(),
      createdAt: new Date().toISOString(),
    });

    setSubmitted(true);
  };

  return (
    <main className="blessings-page">
      <button
        type="button"
        className="blessings-close-button"
        onClick={() => {
          window.location.href = "/";
        }}
        aria-label="Close blessings page"
        title="Close"
      >
        <X size={19} strokeWidth={1.5} />
      </button>
      <div className="blessings-page-card">
        <span className="section-eyebrow">
          A NEW BEGINNING
        </span>

        <Heart className="blessings-page-heart" size={35} />

        {submitted ? (
          <div className="blessings-thankyou">
            <CheckCircle2 size={48} />

            <h1>Thank You, {name}!</h1>

            <p>
              Your love and blessings mean the world to us.
              We will cherish your beautiful wishes forever.
            </p>

            <span>With love and gratitude ♡</span>
          </div>
        ) : (
          <>
            <h1>Send Us Your Blessings</h1>

            <p className="blessings-page-description">
              Your blessings are the most beautiful gift
              as we begin our journey together.
            </p>

            <form onSubmit={handleSubmit}>
              <label htmlFor="blessing-name">
                Your Name
              </label>

              <input
                id="blessing-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                required
                maxLength={100}
              />

              <label htmlFor="blessing-message">
                Your Blessing & Wishes
              </label>

              <textarea
                id="blessing-message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your heartfelt wishes..."
                rows={5}
                maxLength={1000}
                required
              />

              <button type="submit">
                <Send size={16} />
                Send With Love
              </button>
            </form>
          </>
        )}
      </div>
    </main>
  );
}
