import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from "lucide-react";

import { weddingData } from "../../data/weddingData";
import "./GallerySection.css";

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeImage, setActiveImage] = useState(null);

  const filteredImages =
    activeCategory === "All"
      ? weddingData.gallery.images
      : weddingData.gallery.images.filter(
          (image) => image.category === activeCategory
        );

  const currentIndex = filteredImages.findIndex(
    (image) => image.id === activeImage?.id
  );

  const closeLightbox = () => setActiveImage(null);

  const showNext = () => {
    if (currentIndex < 0) return;

    const nextIndex = (currentIndex + 1) % filteredImages.length;
    setActiveImage(filteredImages[nextIndex]);
  };

  const showPrevious = () => {
    if (currentIndex < 0) return;

    const previousIndex =
      (currentIndex - 1 + filteredImages.length) %
      filteredImages.length;

    setActiveImage(filteredImages[previousIndex]);
  };

  useEffect(() => {
    if (!activeImage) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowRight") showNext();
      if (event.key === "ArrowLeft") showPrevious();
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeImage, currentIndex, filteredImages]);

  return (
    <section className="gallery-section" id="gallery">
      <div className="gallery-container">
        <div className="gallery-heading">
          <span className="section-eyebrow">
            {weddingData.gallery.eyebrow}
          </span>

          <span className="gallery-heading-symbol">✦</span>

          <h2>{weddingData.gallery.title}</h2>

          <p>{weddingData.gallery.description}</p>

          <div className="gallery-heading-line">
            <span />
            <i>❖</i>
            <span />
          </div>
        </div>

        <div className="gallery-filters">
          {weddingData.gallery.categories.map((category) => (
            <button
              key={category}
              type="button"
              className={
                activeCategory === category ? "active" : ""
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <motion.div layout className="gallery-grid">
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image, index) => (
              <motion.button
                layout
                key={image.id}
                type="button"
                className={`gallery-item gallery-item-${index % 6}`}
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.5 }}
                onClick={() => setActiveImage(image)}
                aria-label={`View ${image.title}`}
              >
                <img
                  src={image.src}
                  alt={image.title}
                  loading="lazy"
                />

                <span className="gallery-image-overlay">
                  <span className="gallery-image-title">
                    {image.title}
                  </span>

                  <Maximize2 size={19} />
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="gallery-bottom-note">
          <span>✧</span>
          <p>Memories that will last a lifetime</p>
          <span>✧</span>
        </div>
      </div>

      <AnimatePresence>
        {activeImage && (
          <motion.div
            className="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <button
              type="button"
              className="lightbox-close"
              onClick={closeLightbox}
              aria-label="Close gallery"
            >
              <X />
            </button>

            <button
              type="button"
              className="lightbox-arrow lightbox-previous"
              onClick={(event) => {
                event.stopPropagation();
                showPrevious();
              }}
              aria-label="Previous image"
            >
              <ChevronLeft />
            </button>

            <motion.div
              className="lightbox-content"
              key={activeImage.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              onClick={(event) => event.stopPropagation()}
            >
              <img src={activeImage.src} alt={activeImage.title} />

              <div className="lightbox-caption">
                <span>{activeImage.category}</span>
                <h3>{activeImage.title}</h3>
                <p>
                  {currentIndex + 1} / {filteredImages.length}
                </p>
              </div>
            </motion.div>

            <button
              type="button"
              className="lightbox-arrow lightbox-next"
              onClick={(event) => {
                event.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
            >
              <ChevronRight />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}