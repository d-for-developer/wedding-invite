
import Navbar from "../components/Navbar/Navbar";
import HeroSection from "../components/Hero/HeroSection";
import CoupleSection from "../components/Couple/CoupleSection";
import StorySection from "../components/Story/StorySection";
import Countdown from "../components/Countdown/Countdown";
import EventsSection from "../components/Events/EventsSection";
import GallerySection from "../components/Gallery/GallerySection";
import VenueSection from "../components/Venue/VenueSection";
import RSVPSection from "../components/RSVP/RSVPSection";
import DigitalBlessings from "../components/Blessings/DigitalBlessings";
import WeddingFooter from "../components/Footer/WeddingFooter";

export default function MainWeddingPage() {
    return (
        <main className="wedding-website">
            <Navbar />

            {/* 01 - Main Hero */}
            <HeroSection />

            {/* 02 - Meet The Couple */}
            <CoupleSection />

            {/* 03 - Our Love Story */}
            <StorySection />

            {/* 04 - Wedding Countdown */}
            <Countdown />

            {/* 05 - Events */}
            <EventsSection />

            {/* 06 - Gallery */}
            <GallerySection />

            {/* 07 - Venue */}
            <VenueSection />

            {/* 08 - RSVP */}
            <RSVPSection />

            {/* 09 - Digital Blessings */}
            <DigitalBlessings />

            {/* 10 - Footer */}
            <WeddingFooter />

        </main>
    );
}
