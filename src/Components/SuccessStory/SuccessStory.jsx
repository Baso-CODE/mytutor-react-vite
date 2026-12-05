import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";

import { A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "./SuccessStory.css";

// ==========================================
// SUCCESS STORY DATA
// ==========================================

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

// ==========================================
// SUCCESS STORY COMPONENT
// ==========================================

const getRegionSeed = (region) => {
  return Array.from(region.toLowerCase()).reduce(
    (hash, char) => (Math.imul(31, hash) + char.charCodeAt(0)) >>> 0,
    0,
  );
};

const getRegionalContent = (regionName) => {
  const variations = [
    {
      title: `Success Story Alfa Privat untuk Siswa di ${regionName}`,
      description: `Bagi siswa di ${regionName} yang sedang mempersiapkan diri masuk perguruan tinggi, kisah keberhasilan siswa Alfa Privat berikut dapat menjadi referensi dan motivasi belajar.`,
    },
    {
      title: `Inspirasi Keberhasilan Akademik bagi Siswa di ${regionName}`,
      description: `Kenali kisah siswa Alfa Privat yang berhasil diterima di berbagai universitas sebagai inspirasi bagi siswa di ${regionName} dalam merencanakan persiapan pendidikan tinggi.`,
    },
    {
      title: `Kisah Sukses Masuk Perguruan Tinggi untuk Inspirasi Siswa ${regionName}`,
      description: `Untuk siswa dan orang tua di ${regionName}, berikut dokumentasi keberhasilan siswa Alfa Privat yang dapat menjadi motivasi dalam mempersiapkan perjalanan menuju perguruan tinggi.`,
    },
    {
      title: `Cerita Keberhasilan Siswa Alfa Privat — Referensi bagi ${regionName}`,
      description: `Jelajahi Success Story Alfa Privat dari berbagai universitas sebagai referensi bagi keluarga di ${regionName} yang sedang mempertimbangkan pendampingan belajar untuk persiapan kuliah.`,
    },
    {
      title: `Inspirasi Persiapan Masuk Universitas bagi Siswa di ${regionName}`,
      description: `Siswa di ${regionName} dapat mengambil inspirasi dari dokumentasi keberhasilan siswa Alfa Privat berikut untuk merencanakan target belajar dan persiapan seleksi perguruan tinggi.`,
    },
  ];

  return variations[
    getRegionSeed(`${regionName}-success-story`) % variations.length
  ];
};

const SuccessStory = ({ wilayah = "" }) => {
  const regionName = typeof wilayah === "string" ? wilayah.trim() : "";

  const selectedContent = regionName
    ? getRegionalContent(regionName)
    : {
        title: "SUCCESS STORY",
        description:
          "Tim kami telah membantu siswa diterima di berbagai universitas berikut:",
      };

  const getImageAlt = (item) => {
    const base = `Success Story ${item.name} bersama My Tutor by Alfa Privat`;

    return regionName
      ? `${base} — inspirasi persiapan kuliah bagi siswa di ${regionName}`
      : base;
  };

  // SWIPER STATE
  const swiperRef = useRef(null);

  const [activePage, setActivePage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  // LIGHTBOX STATE
  const [selectedIndex, setSelectedIndex] = useState(null);

  const closeButtonRef = useRef(null);
  const dialogRef = useRef(null);
  const previousFocusRef = useRef(null);
  const touchStartRef = useRef(null);

  const isOpen = selectedIndex !== null;

  const activeItem = selectedIndex !== null ? data[selectedIndex] : null;

  // ==========================================
  // SWIPER SYNCHRONIZATION
  // ==========================================

  const syncSwiper = (swiper) => {
    if (!swiper || swiper.destroyed) return;

    swiperRef.current = swiper;

    setActivePage(swiper.snapIndex ?? 0);
    setTotalPages(swiper.snapGrid.length);
  };

  const previousSlide = () => {
    const swiper = swiperRef.current;

    if (!swiper || swiper.destroyed) return;

    swiper.slidePrev();
  };

  const nextSlide = () => {
    const swiper = swiperRef.current;

    if (!swiper || swiper.destroyed) return;

    swiper.slideNext();
  };

  const goToPage = (pageIndex) => {
    const swiper = swiperRef.current;

    if (!swiper || swiper.destroyed) return;

    const slidesPerGroup = swiper.params.slidesPerGroup || 1;

    swiper.slideTo(pageIndex * slidesPerGroup);
  };

  // ==========================================
  // LIGHTBOX NAVIGATION
  // ==========================================

  const openLightbox = (index) => {
    // Jangan membuka popup ketika user sedang drag Swiper.
    if (swiperRef.current?.allowClick === false) return;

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

  // ==========================================
  // KEYBOARD + SCROLL LOCK + FOCUS MANAGEMENT
  // ==========================================

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();

        setSelectedIndex(null);
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();

        setSelectedIndex((current) =>
          current === null ? null : (current - 1 + data.length) % data.length,
        );
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();

        setSelectedIndex((current) =>
          current === null ? null : (current + 1) % data.length,
        );
      }

      // FOCUS TRAP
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

      touchStartRef.current = null;

      previousFocusRef.current?.focus?.();
    };
  }, [isOpen]);

  // ==========================================
  // MOBILE LIGHTBOX SWIPE
  // ==========================================

  const handleTouchStart = (event) => {
    if (event.touches.length !== 1) {
      touchStartRef.current = null;
      return;
    }

    const touch = event.touches[0];

    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
    };
  };

  const handleTouchMove = (event) => {
    if (event.touches.length > 1) {
      touchStartRef.current = null;
    }
  };

  const handleTouchEnd = (event) => {
    if (!touchStartRef.current) return;

    const touch = event.changedTouches[0];

    const deltaX = touch.clientX - touchStartRef.current.x;

    const deltaY = touch.clientY - touchStartRef.current.y;

    touchStartRef.current = null;

    if (Math.abs(deltaX) < 55 || Math.abs(deltaX) <= Math.abs(deltaY)) {
      return;
    }

    if (deltaX < 0) {
      showNext();
    } else {
      showPrevious();
    }
  };

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <section
      className="success-story-container"
      aria-label={selectedContent.title}>
      {/* HEADER */}
      <h2>{selectedContent.title}</h2>

      <p className="success-story-description">{selectedContent.description}</p>

      {/* ======================================
          SWIPER CAROUSEL
      ====================================== */}

      <div className="success-story-carousel">
        <div className="success-story-carousel-track">
          {/* DESKTOP PREVIOUS BUTTON */}
          <button
            type="button"
            className="success-story-nav success-story-nav-prev"
            onClick={previousSlide}
            aria-label="Success Story sebelumnya">
            <ChevronLeft size={23} strokeWidth={2.2} />
          </button>

          {/* SWIPER */}
          <Swiper
            modules={[A11y]}
            onSwiper={syncSwiper}
            onSlideChange={syncSwiper}
            onSnapGridLengthChange={syncSwiper}
            onBreakpoint={syncSwiper}
            onResize={syncSwiper}
            slidesPerView={2}
            slidesPerGroup={2}
            spaceBetween={10}
            speed={500}
            grabCursor
            rewind
            watchOverflow
            preventClicks
            preventClicksPropagation
            breakpoints={{
              320: {
                slidesPerView: 2,
                slidesPerGroup: 2,
                spaceBetween: 10,
              },
              640: {
                slidesPerView: 2,
                slidesPerGroup: 2,
                spaceBetween: 15,
              },
              768: {
                slidesPerView: 2,
                slidesPerGroup: 2,
                spaceBetween: 18,
              },
              1024: {
                slidesPerView: 3,
                slidesPerGroup: 3,
                spaceBetween: 20,
              },
              1280: {
                slidesPerView: 3,
                slidesPerGroup: 3,
                spaceBetween: 24,
              },
            }}
            a11y={{
              enabled: true,
            }}
            className="success-story-swiper">
            {data.map((item, index) => (
              <SwiperSlide key={item.image}>
                <button
                  type="button"
                  className="success-story-item"
                  onClick={() => openLightbox(index)}
                  aria-label={`Perbesar Success Story ${item.name}`}>
                  <div className="success-story-image-wrapper">
                    <img
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      src={item.image}
                      alt={getImageAlt(item)}
                    />

                    {/* GLASS REFLECTION */}
                    <span
                      className="success-story-card-reflection"
                      aria-hidden="true"
                    />

                    {/* ZOOM ICON */}
                    <span
                      className="success-story-zoom-icon"
                      aria-hidden="true">
                      <ZoomIn size={19} strokeWidth={2} />
                    </span>
                  </div>
                </button>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* DESKTOP NEXT BUTTON */}
          <button
            type="button"
            className="success-story-nav success-story-nav-next"
            onClick={nextSlide}
            aria-label="Success Story berikutnya">
            <ChevronRight size={23} strokeWidth={2.2} />
          </button>
        </div>

        {/* ======================================
            CUSTOM PAGINATION
            OUTSIDE SWIPER
        ====================================== */}

        <div className="success-story-controls">
          {/* MOBILE PREVIOUS */}
          <button
            type="button"
            className="success-story-nav success-story-mobile-nav"
            onClick={previousSlide}
            aria-label="Success Story sebelumnya">
            <ChevronLeft size={19} strokeWidth={2.2} />
          </button>

          {/* PAGINATION BULLETS */}
          <div
            className="success-story-pagination"
            aria-label="Halaman Success Story">
            {Array.from({ length: totalPages }).map((_, index) => (
              <button
                key={index}
                type="button"
                className={`success-story-pagination-button ${
                  activePage === index ? "is-active" : ""
                }`}
                onClick={() => goToPage(index)}
                aria-label={`Lihat halaman Success Story ${index + 1}`}
                aria-current={activePage === index ? "true" : undefined}>
                <span />
              </button>
            ))}
          </div>

          {/* MOBILE NEXT */}
          <button
            type="button"
            className="success-story-nav success-story-mobile-nav"
            onClick={nextSlide}
            aria-label="Success Story berikutnya">
            <ChevronRight size={19} strokeWidth={2.2} />
          </button>
        </div>

        {/* SWIPE INSTRUCTION */}
        <p className="success-story-swipe-note">
          Geser untuk melihat lainnya • Klik foto untuk memperbesar
        </p>
      </div>

      {/* ======================================
          LIQUID GLASS LIGHTBOX
          RENDER USING REACT PORTAL
      ====================================== */}

      {isOpen &&
        activeItem &&
        createPortal(
          <div
            className="success-story-lightbox"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                closeLightbox();
              }
            }}>
            {/* BLURRED BACKDROP */}
            <div
              className="success-story-lightbox-backdrop"
              aria-hidden="true"
            />

            {/* GLASS PANEL */}
            <div
              ref={dialogRef}
              className="success-story-lightbox-panel"
              role="dialog"
              aria-modal="true"
              aria-label={`Success Story ${activeItem.name}`}>
              <div
                className="success-story-lightbox-reflection"
                aria-hidden="true"
              />

              {/* LIGHTBOX HEADER */}
              <div className="success-story-lightbox-header">
                <div className="success-story-lightbox-heading">
                  <h3>{activeItem.name}</h3>

                  <p aria-live="polite">
                    Success Story • {selectedIndex + 1} dari {data.length}
                  </p>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  className="success-story-lightbox-close"
                  onClick={closeLightbox}
                  aria-label="Tutup foto">
                  <X size={21} strokeWidth={2} />
                </button>
              </div>

              {/* IMAGE VIEWER */}
              <div
                className="success-story-lightbox-viewer"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                onTouchCancel={() => {
                  touchStartRef.current = null;
                }}>
                <img
                  key={activeItem.image}
                  className="success-story-lightbox-image"
                  src={activeItem.image}
                  alt={getImageAlt(activeItem)}
                  decoding="async"
                  draggable={false}
                />
              </div>

              {/* LIGHTBOX CONTROLS */}
              <div className="success-story-lightbox-footer">
                <button
                  type="button"
                  className="success-story-lightbox-arrow is-prev"
                  onClick={showPrevious}
                  aria-label="Lihat foto sebelumnya">
                  <ChevronLeft size={22} strokeWidth={2.2} />
                </button>

                <div className="success-story-lightbox-caption">
                  <span>{activeItem.name}</span>

                  <small>
                    {selectedIndex + 1} / {data.length}
                  </small>
                </div>

                <button
                  type="button"
                  className="success-story-lightbox-arrow is-next"
                  onClick={showNext}
                  aria-label="Lihat foto berikutnya">
                  <ChevronRight size={22} strokeWidth={2.2} />
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
};

export default SuccessStory;
