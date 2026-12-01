
import { QRCodeSVG } from "qrcode.react";
import { Heart, ArrowUpRight } from "lucide-react";
import "./DigitalBlessings.css";

export default function DigitalBlessings() {
  const blessingUrl = `${window.location.origin}/blessings`;

  return (
    <section className="digital-blessings" id="blessings">
      <div className="blessings-inner">
        <span className="section-eyebrow">
          WITH LOVE AND GRATITUDE
        </span>

        <span className="blessings-symbol">♡</span>

        <h2>Your Blessings Mean Everything</h2>

        <p className="blessings-message">
          Your blessings are the most beautiful gift as we
          begin our journey together.
        </p>

        <div className="blessings-qr-card">
          <QRCodeSVG
            value={blessingUrl}
            size={180}
            level="H"
            bgColor="#F5ECD8"
            fgColor="#11100D"
            includeMargin
          />

          <span>SCAN TO SEND YOUR BLESSINGS</span>
        </div>

        <a href="/blessings" className="blessings-button">
          Send Your Blessings
          <ArrowUpRight size={16} />
        </a>

        <div className="blessings-footer">
          <Heart size={15} />
          <span>Every blessing makes our new beginning more beautiful.</span>
        </div>
      </div>
    </section>
  );
}
