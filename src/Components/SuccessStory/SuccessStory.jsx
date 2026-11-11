import { useEffect, useRef, useState } from "react";
import "./SuccessStory.css";

const data = [
  { image: "/images/success-story/abysal.jpeg", name: "Abysal" },
  { image: "/images/success-story/Alba.jpg", name: "Alba" },
  { image: "/images/success-story/ariqah.webp", name: "Ariqah" },
  { image: "/images/success-story/arya.jpeg", name: "Arya" },
  { image: "/images/success-story/dewita.jpeg", name: "Dewita" },
  { image: "/images/success-story/Diandra-Undi.jpeg", name: "Diandra UNDIP" },
  { image: "/images/success-story/Diandra_IUP_ITB.jpeg", name: "Diandara ITB" },
  { image: "/images/success-story/Dias.jpeg", name: "Dias" },
  { image: "/images/success-story/eshan.webp", name: "Eshan" },
  { image: "/images/success-story/hanin.webp", name: "Hanin" },
  { image: "/images/success-story/jeriko.webp", name: "Jeriko" },
  { image: "/images/success-story/kevin.webp", name: "Kevin" },
  { image: "/images/success-story/Linda.jpeg", name: "Linda" },
  { image: "/images/success-story/reka.jpeg", name: "Reka" },
  { image: "/images/success-story/reyza.jpg", name: "Reyza" },
  { image: "/images/success-story/Rissa.jpeg", name: "Rissa" },
  { image: "/images/success-story/Roida.jpeg", name: "Roida" },
  {
    image: "/images/success-story/Success_Story_Diandra.jpeg",
    name: "Diandra",
  },
  { image: "/images/success-story/viona.jpg", name: "Viona" },
  { image: "/images/success-story/zadwa.webp", name: "Zadwa" },
  { image: "/images/success-story/ichwan.jpeg", name: "Ichwan" },
];

const SuccessStory = () => {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const closeButtonRef = useRef(null);
  const dialogRef = useRef(null);
  const previousFocusRef = useRef(null);
  const touchStartRef = useRef(null);

  const isOpen = selectedIndex !== null;

  const openLightbox = (index) => {
    previousFocusRef.current = document.activeElement;
    setSelectedIndex(index);
  };

  const closeLightbox = () => {
    setSelectedIndex(null);
  };

  const showPrevious = () => {
    setSelectedIndex((current) => {
      if (current === null) return null;
      return (current - 1 + data.length) % data.length;
    });
  };

  const showNext = () => {
    setSelectedIndex((current) => {
      if (current === null) return null;
      return (current + 1) % data.length;
    });
  };

  // Keyboard navigation, focus management, scroll lock
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPrevious();
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        showNext();
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll(
            'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
          ),
        );

        if (!focusable.length) {
          event.preventDefault();
          return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (!dialogRef.current.contains(document.activeElement)) {
          event.preventDefault();
          first.focus();
        } else if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen]);

  // Swipe mobile
  const handleTouchStart = (event) => {
    const touch = event.changedTouches[0];

    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
    };
  };

  const handleTouchEnd = (event) => {
    if (!touchStartRef.current) return;

    const touch = event.changedTouches[0];

    const deltaX = touch.clientX - touchStartRef.current.x;
    const deltaY = touch.clientY - touchStartRef.current.y;

    touchStartRef.current = null;

    // Jangan mengganggu gerakan vertikal
    if (Math.abs(deltaX) < 55 || Math.abs(deltaX) <= Math.abs(deltaY)) {
      return;
    }

    if (deltaX < 0) {
      showNext();
    } else {
      showPrevious();
    }
  };

  const activeItem = selectedIndex !== null ? data[selectedIndex] : null;

  return (
    <section className="success-story-container">
      {/* HEADER */}
      <h2>SUCCESS STORY</h2>

      <p className="success-story-description">
        Tim kami telah membantu siswa diterima di berbagai universitas berikut:
      </p>

      {/* IMAGE GALLERY */}
      <div className="success-story-content">
        {data.map((item, index) => (
          <button
            key={`${item.image}-${index}`}
            type="button"
            className="success-story-item"
            onClick={() => openLightbox(index)}
            aria-label={`Perbesar Success Story ${item.name}`}>
            <img
              loading="lazy"
              decoding="async"
              src={item.image}
              alt={`Success Story ${item.name} - My Tutor by Alfa Privat`}
            />

            {/* SUBTLE GLASS HIGHLIGHT */}
            <span
              className="success-story-card-reflection"
              aria-hidden="true"
            />

            {/* HOVER ICON */}
            <span className="success-story-zoom-icon" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round">
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="m16 16 5 5" />
                <path d="M8 10.5h5" />
                <path d="M10.5 8v5" />
              </svg>
            </span>
          </button>
        ))}
      </div>

      {/* =====================================
          LIQUID GLASS LIGHTBOX
      ===================================== */}
      {isOpen && activeItem && (
        <div
          className="success-story-lightbox"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeLightbox();
            }
          }}>
          {/* BLURRED BACKDROP */}
          <div className="success-story-lightbox-backdrop" aria-hidden="true" />

          {/* CENTERED GLASS PANEL */}
          <div
            ref={dialogRef}
            className="success-story-lightbox-panel"
            role="dialog"
            aria-modal="true"
            aria-label={`Success Story ${activeItem.name}`}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}>
            {/* GLASS REFLECTION */}
            <div
              className="success-story-lightbox-reflection"
              aria-hidden="true"
            />

            {/* PANEL HEADER */}
            <div className="success-story-lightbox-header">
              <div className="success-story-lightbox-heading">
                <h3>{activeItem.name}</h3>
                <p>
                  Success Story • {selectedIndex + 1} dari {data.length}
                </p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                className="success-story-lightbox-close"
                onClick={closeLightbox}
                aria-label="Tutup foto">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round">
                  <path d="M5 5 19 19M19 5 5 19" />
                </svg>
              </button>
            </div>

            {/* IMAGE VIEWER */}
            <div className="success-story-lightbox-viewer">
              <button
                type="button"
                className="success-story-lightbox-arrow is-prev"
                onClick={showPrevious}
                aria-label="Lihat foto sebelumnya">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>

              {/* IMAGE: CONTAIN, NEVER CROP */}
              <img
                key={activeItem.image}
                className="success-story-lightbox-image"
                src={activeItem.image}
                alt={`Success Story ${activeItem.name}`}
                decoding="async"
              />

              <button
                type="button"
                className="success-story-lightbox-arrow is-next"
                onClick={showNext}
                aria-label="Lihat foto berikutnya">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>

            {/* FOOTER */}
            <div className="success-story-lightbox-footer">
              <span>{activeItem.name}</span>
              <span>
                {selectedIndex + 1} / {data.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default SuccessStory;
