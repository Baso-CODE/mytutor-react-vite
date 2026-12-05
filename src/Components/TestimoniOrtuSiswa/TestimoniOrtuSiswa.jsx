import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { FiChevronLeft, FiChevronRight, FiX, FiZoomIn } from "react-icons/fi";

import { A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "./TestimoniOrtuSiswa.css";

// ==========================================
// TESTIMONIAL DATA
// ==========================================

const testimonialDummyData = [
  {
    id: 1,
    studentName: "Joy Emeraldia Saka",
    parentName: "Bu Esti",
    grade: "Calistung",
    image: "/images/testimoni-siswa/Bu-Esti.webp",
    alt: "Testimoni siswa Alfa Privat Joy Emeraldia Saka",
  },
  {
    id: 2,
    studentName: "Febya",
    parentName: "Bu Lydia",
    grade: "Calistung",
    image: "/images/testimoni-siswa/Bu-Lydia.webp",
    alt: "Testimoni siswa Alfa Privat Febya",
  },
  {
    id: 3,
    studentName: "Nathanel Ardyan Kusumo",
    parentName: "Bu Niken",
    grade: "7 SMP",
    image: "/images/testimoni-siswa/Bu-Niken.webp",
    alt: "Testimoni siswa Alfa Privat Nathanel Ardyan Kusumo",
  },
  {
    id: 4,
    studentName: "Adela N A",
    parentName: "Bu Nuri",
    grade: "6 SD",
    image: "/images/testimoni-siswa/Bu-Nuri.webp",
    alt: "Testimoni siswa Alfa Privat Adela N A",
  },
  {
    id: 5,
    studentName: "Zivana Medina Muktiono",
    parentName: "Bu Paini",
    grade: "10 SMA",
    image: "/images/testimoni-siswa/Bu-Paini.webp",
    alt: "Testimoni siswa Alfa Privat Zivana Medina Muktiono",
  },
  {
    id: 6,
    studentName: "Fiza",
    parentName: "Bu Vina",
    grade: "Calistung",
    image: "/images/testimoni-siswa/Bu-Vina.webp",
    alt: "Testimoni siswa Alfa Privat Fiza",
  },
  {
    id: 7,
    studentName: "Mellynda Aisyah Maharani",
    parentName: "Bu Diani Amiruddin",
    grade: "11 SMA",
    image: "/images/testimoni-siswa/Bu-Diani-Amirudin.webp",
    alt: "Testimoni siswa Alfa Privat Mellynda Aisyah Maharani",
  },
  {
    id: 8,
    studentName: "Ahmad Fatihal Rahman",
    parentName: "Bu Sulis",
    grade: "11 SMA",
    image: "/images/testimoni-siswa/Bu-Sulis.webp",
    alt: "Testimoni siswa Alfa Privat Ahmad Fatihal Rahman",
  },
  {
    id: 9,
    studentName: "Avraham Philip L",
    parentName: "Pak Philip",
    grade: "7 SMP",
    image: "/images/testimoni-siswa/Pak-Philip.webp",
    alt: "Testimoni siswa Alfa Privat Avraham Philip L",
  },
];

const TOTAL_TESTIMONIALS = testimonialDummyData.length;

// ==========================================
// TESTIMONIAL COMPONENT
// ==========================================

// ==========================================
// REGIONAL SEO CONTENT
// ==========================================

const getRegionSeed = (region) => {
  return Array.from(region.toLowerCase()).reduce(
    (hash, char) => (Math.imul(31, hash) + char.charCodeAt(0)) >>> 0,
    0,
  );
};

const getRegionalContent = (region) => {
  if (!region) {
    return {
      title: "Apa yang Mereka Rasakan?",
      subtitle:
        "Cerita dan pengalaman siswa bersama Alfa Privat dalam meningkatkan pemahaman, prestasi, dan kepercayaan diri dalam belajar.",
    };
  }

  const variations = [
    {
      title: `Testimoni Alfa Privat untuk Referensi Orang Tua di ${region}`,
      subtitle: `Bagi keluarga di ${region} yang sedang mempertimbangkan les privat, simak pengalaman siswa dan orang tua bersama Alfa Privat sebagai bahan pertimbangan sebelum memilih program belajar.`,
    },
    {
      title: `Cerita Belajar Bersama Alfa Privat bagi Keluarga di ${region}`,
      subtitle: `Kenali pengalaman pendampingan akademik dari siswa berbagai jenjang pendidikan sebagai referensi bagi orang tua di ${region} dalam menentukan kebutuhan belajar anak.`,
    },
    {
      title: `Mengenal Pengalaman Les Privat untuk Orang Tua di ${region}`,
      subtitle: `Orang tua di ${region} dapat menyimak cerita siswa dan keluarga berikut untuk mendapatkan gambaran mengenai pengalaman belajar bersama Alfa Privat.`,
    },
    {
      title: `Testimoni Orang Tua dan Siswa untuk Keluarga di ${region}`,
      subtitle: `Sebelum menentukan pilihan pendampingan belajar di ${region}, kenali pengalaman keluarga lain bersama Alfa Privat, mulai dari jenjang calistung hingga SMA.`,
    },
    {
      title: `Inspirasi Pendampingan Belajar bagi Siswa di ${region}`,
      subtitle: `Dokumentasi pengalaman siswa dan orang tua Alfa Privat berikut dapat menjadi referensi bagi keluarga di ${region} yang ingin mendukung pemahaman dan kepercayaan diri anak dalam belajar.`,
    },
  ];

  return variations[
    getRegionSeed(`${region}-testimoni-ortu-siswa`) % variations.length
  ];
};

export default function TestimoniOrtuSiswa({ wilayah = "" }) {
  const regionName = typeof wilayah === "string" ? wilayah.trim() : "";
  const selectedContent = getRegionalContent(regionName);

  const getImageAlt = (item) => {
    const base = `Testimoni ${item.parentName} tentang pembelajaran ${item.studentName} (${item.grade}) bersama Alfa Privat`;
    return regionName ? `${base} — referensi keluarga di ${regionName}` : base;
  };

  // SWIPER STATE
  const swiperRef = useRef(null);

  const [activePage, setActivePage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  // LIGHTBOX STATE
  const [selectedIndex, setSelectedIndex] = useState(null);

  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);
  const touchStartRef = useRef(null);

  const isOpen = selectedIndex !== null;

  const selectedItem =
    selectedIndex !== null ? testimonialDummyData[selectedIndex] : null;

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

  const openLightbox = (index, event) => {
    // Jangan membuka popup ketika user sedang swipe.
    if (swiperRef.current?.allowClick === false) return;

    previousFocusRef.current = event.currentTarget;

    setSelectedIndex(index);
  };

  const closeLightbox = () => {
    setSelectedIndex(null);
  };

  const previousImage = () => {
    setSelectedIndex((current) =>
      current === null
        ? null
        : (current - 1 + TOTAL_TESTIMONIALS) % TOTAL_TESTIMONIALS,
    );
  };

  const nextImage = () => {
    setSelectedIndex((current) =>
      current === null ? null : (current + 1) % TOTAL_TESTIMONIALS,
    );
  };

  // ==========================================
  // DIALOG + KEYBOARD + SCROLL LOCK
  // ==========================================

  useEffect(() => {
    if (!isOpen || !dialogRef.current) return;

    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;

    if (!dialog.open) {
      dialog.showModal();
    }

    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();

        setSelectedIndex((current) =>
          current === null
            ? null
            : (current - 1 + TOTAL_TESTIMONIALS) % TOTAL_TESTIMONIALS,
        );
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();

        setSelectedIndex((current) =>
          current === null ? null : (current + 1) % TOTAL_TESTIMONIALS,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      if (dialog.open) {
        dialog.close();
      }

      document.body.style.overflow = previousOverflow;

      window.removeEventListener("keydown", handleKeyDown);

      touchStartRef.current = null;

      previousFocusRef.current?.focus?.();
    };
  }, [isOpen]);

  // ==========================================
  // SWIPE INSIDE LIGHTBOX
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
    const start = touchStartRef.current;

    touchStartRef.current = null;

    if (!start) return;

    const touch = event.changedTouches[0];

    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;

    if (Math.abs(deltaX) < 55 || Math.abs(deltaX) <= Math.abs(deltaY)) {
      return;
    }

    if (deltaX < 0) {
      nextImage();
    } else {
      previousImage();
    }
  };

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <>
      <section
        id="testimoni"
        className="testimoni-section"
        aria-label={selectedContent.title}>
        <div className="testimoni-container">
          {/* HEADER */}
          <div className="testimoni-header">
            <h2 className="testimoni-title">{selectedContent.title}</h2>

            <p className="testimoni-subtitle">{selectedContent.subtitle}</p>
          </div>

          {/* ======================================
              SWIPER CAROUSEL
          ====================================== */}

          <div className="testimoni-carousel">
            <div className="testimoni-carousel-track">
              {/* DESKTOP PREVIOUS */}
              <button
                type="button"
                className="testimoni-nav testimoni-nav-prev"
                onClick={previousSlide}
                aria-label="Testimoni sebelumnya">
                <FiChevronLeft size={23} />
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
                a11y={{
                  enabled: true,
                }}
                breakpoints={{
                  320: {
                    slidesPerView: 2,
                    slidesPerGroup: 2,
                    spaceBetween: 10,
                  },
                  640: {
                    slidesPerView: 2,
                    slidesPerGroup: 2,
                    spaceBetween: 16,
                  },
                  768: {
                    slidesPerView: 2,
                    slidesPerGroup: 2,
                    spaceBetween: 18,
                  },
                  1024: {
                    slidesPerView: 3,
                    slidesPerGroup: 3,
                    spaceBetween: 22,
                  },
                  1280: {
                    slidesPerView: 3,
                    slidesPerGroup: 3,
                    spaceBetween: 24,
                  },
                }}
                className="testimoni-swiper">
                {testimonialDummyData.map((item, index) => (
                  <SwiperSlide key={item.id}>
                    {/* LIQUID GLASS CARD */}
                    <button
                      type="button"
                      className="testimoni-card"
                      onClick={(event) => openLightbox(index, event)}
                      aria-label={`Perbesar testimoni ${item.studentName}`}>
                      {/* IMAGE */}
                      <div className="testimoni-image-wrapper">
                        <img
                          src={item.image}
                          alt={getImageAlt(item)}
                          loading="lazy"
                          decoding="async"
                          draggable={false}
                          className="testimoni-image"
                        />

                        {/* GLASS REFLECTION */}
                        <span
                          className="testimoni-card-reflection"
                          aria-hidden="true"
                        />

                        {/* ZOOM ICON */}
                        <span className="testimoni-zoom" aria-hidden="true">
                          <FiZoomIn size={19} />
                        </span>
                      </div>

                      {/* STUDENT INFORMATION */}
                      <div className="testimoni-info">
                        <p className="testimoni-student-name">
                          {item.studentName}
                        </p>

                        <div className="testimoni-meta">
                          <span className="testimoni-parent-name">
                            {item.parentName}
                          </span>

                          <span className="testimoni-grade">{item.grade}</span>
                        </div>
                      </div>
                    </button>
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* DESKTOP NEXT */}
              <button
                type="button"
                className="testimoni-nav testimoni-nav-next"
                onClick={nextSlide}
                aria-label="Testimoni berikutnya">
                <FiChevronRight size={23} />
              </button>
            </div>

            {/* ======================================
                CUSTOM PAGINATION
            ====================================== */}

            <div className="testimoni-controls">
              {/* MOBILE PREVIOUS */}
              <button
                type="button"
                className="testimoni-nav testimoni-mobile-nav"
                onClick={previousSlide}
                aria-label="Testimoni sebelumnya">
                <FiChevronLeft size={19} />
              </button>

              {/* PAGINATION BULLETS */}
              <div
                className="testimoni-pagination"
                aria-label="Halaman testimoni">
                {Array.from({
                  length: totalPages,
                }).map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    className={`testimoni-pagination-button ${
                      activePage === index ? "is-active" : ""
                    }`}
                    onClick={() => goToPage(index)}
                    aria-label={`Lihat halaman testimoni ${index + 1}`}
                    aria-current={activePage === index ? "true" : undefined}>
                    <span />
                  </button>
                ))}
              </div>

              {/* MOBILE NEXT */}
              <button
                type="button"
                className="testimoni-nav testimoni-mobile-nav"
                onClick={nextSlide}
                aria-label="Testimoni berikutnya">
                <FiChevronRight size={19} />
              </button>
            </div>

            {/* SWIPE INSTRUCTION */}
            <p className="testimoni-swipe-note">
              Geser untuk melihat lainnya • Klik foto untuk memperbesar
            </p>
          </div>
        </div>
      </section>

      {/* ==========================================
          LIQUID GLASS LIGHTBOX
          REACT PORTAL
      ========================================== */}

      {createPortal(
        <dialog
          ref={dialogRef}
          className="testimoni-lightbox"
          aria-label={
            selectedItem
              ? `Testimoni ${selectedItem.studentName}`
              : "Detail testimoni siswa"
          }
          onCancel={(event) => {
            event.preventDefault();
            closeLightbox();
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeLightbox();
            }
          }}>
          {isOpen && selectedItem && (
            <div className="testimoni-lightbox-panel">
              {/* GLASS REFLECTION */}
              <span
                className="testimoni-lightbox-reflection"
                aria-hidden="true"
              />

              {/* LIGHTBOX HEADER */}
              <div className="testimoni-lightbox-header">
                <div className="testimoni-lightbox-heading">
                  <h3>{selectedItem.studentName}</h3>

                  <p>
                    {selectedItem.parentName} • {selectedItem.grade}
                  </p>
                </div>

                {/* CLOSE BUTTON */}
                <button
                  ref={closeButtonRef}
                  type="button"
                  className="testimoni-lightbox-close"
                  aria-label="Tutup testimoni"
                  onClick={closeLightbox}>
                  <FiX size={22} />
                </button>
              </div>

              {/* ==================================
                  LARGE IMAGE VIEWER
              ================================== */}

              <div
                className="testimoni-lightbox-content"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                onTouchCancel={() => {
                  touchStartRef.current = null;
                }}>
                <img
                  key={selectedItem.image}
                  src={selectedItem.image}
                  alt={getImageAlt(selectedItem)}
                  className="testimoni-lightbox-image"
                  decoding="async"
                  draggable={false}
                />
              </div>

              {/* ==================================
                  LIGHTBOX NAVIGATION
              ================================== */}

              <div className="testimoni-lightbox-footer">
                {/* PREVIOUS IMAGE */}
                <button
                  type="button"
                  className="testimoni-lightbox-arrow"
                  onClick={previousImage}
                  aria-label="Foto testimoni sebelumnya">
                  <FiChevronLeft size={23} />
                </button>

                {/* PHOTO COUNTER */}
                <div className="testimoni-lightbox-caption" aria-live="polite">
                  <span>
                    {selectedIndex + 1} / {TOTAL_TESTIMONIALS}
                  </span>

                  <small>Geser untuk melihat lainnya</small>
                </div>

                {/* NEXT IMAGE */}
                <button
                  type="button"
                  className="testimoni-lightbox-arrow"
                  onClick={nextImage}
                  aria-label="Foto testimoni berikutnya">
                  <FiChevronRight size={23} />
                </button>
              </div>
            </div>
          )}
        </dialog>,
        document.body,
      )}
    </>
  );
}
