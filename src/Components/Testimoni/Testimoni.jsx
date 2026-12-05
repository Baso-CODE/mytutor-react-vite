import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import { getDataListTestimoni } from "../../Request/Testimoni/getDataListTestimoni.request";
import { getDataTestimoni } from "../../Request/Testimoni/getDataTestimoni.request";

import "swiper/css";
import "./Testimoni.css";

// ==========================================
// TESTIMONI COMPONENT
// ==========================================

const Testimoni = () => {
  // ========================================
  // API DATA
  // ========================================

  const [dataTestimoni, setDataTestimoni] = useState(null);
  const [dataListTestimoni, setDataListTestimoni] = useState([]);

  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  // ========================================
  // SWIPER STATE
  // ========================================

  const swiperRef = useRef(null);

  const [activePage, setActivePage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  // ========================================
  // LIGHTBOX STATE
  // ========================================

  const [selectedIndex, setSelectedIndex] = useState(null);

  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);
  const touchStartRef = useRef(null);

  const totalImages = dataListTestimoni.length;
  const isOpen = selectedIndex !== null;

  const selectedItem =
    selectedIndex !== null ? dataListTestimoni[selectedIndex] : null;

  // ========================================
  // FETCH API DATA
  // ========================================

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        const [headerResult, listResult] = await Promise.all([
          getDataTestimoni(),
          getDataListTestimoni(),
        ]);

        if (!isMounted) return;

        const header = Array.isArray(headerResult?.data)
          ? headerResult.data[0]
          : null;

        const images = Array.isArray(listResult?.data)
          ? listResult.data.filter((item) => item?.url_image)
          : [];

        setDataTestimoni(header);
        setDataListTestimoni(images);
        setHasError(false);
      } catch (error) {
        console.error("Gagal mengambil data testimoni:", error);

        if (isMounted) {
          setHasError(true);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, []);

  // ========================================
  // SWIPER SYNCHRONIZATION
  // ========================================

  const syncSwiper = (swiper) => {
    if (!swiper || swiper.destroyed) return;

    swiperRef.current = swiper;

    setActivePage(swiper.snapIndex ?? 0);
    setTotalPages(swiper.snapGrid?.length ?? 0);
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

    swiper.slideTo(pageIndex);
  };

  // ========================================
  // LIGHTBOX NAVIGATION
  // ========================================

  const openLightbox = (index, event) => {
    // Mencegah popup terbuka ketika user sedang swipe.
    if (swiperRef.current?.allowClick === false) return;

    previousFocusRef.current = event.currentTarget;

    setSelectedIndex(index);
  };

  const closeLightbox = () => {
    setSelectedIndex(null);
  };

  const previousImage = () => {
    if (!totalImages) return;

    setSelectedIndex((current) =>
      current === null ? null : (current - 1 + totalImages) % totalImages,
    );
  };

  const nextImage = () => {
    if (!totalImages) return;

    setSelectedIndex((current) =>
      current === null ? null : (current + 1) % totalImages,
    );
  };

  // ========================================
  // NATIVE DIALOG + SCROLL LOCK
  // ========================================

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!isOpen || !dialog || !totalImages) return;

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
          current === null ? null : (current - 1 + totalImages) % totalImages,
        );
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();

        setSelectedIndex((current) =>
          current === null ? null : (current + 1) % totalImages,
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
  }, [isOpen, totalImages]);

  // ========================================
  // LIGHTBOX MOBILE SWIPE
  // ========================================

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

  // ========================================
  // RENDER
  // ========================================

  return (
    <>
      <section id="testimoni-siswa" className="container-testimoni">
        {/* HEADER */}
        <div className="student-testimoni-header">
          <h2 className="title-testimoni">
            {dataTestimoni?.title || "Testimoni Siswa"}
          </h2>

          <p className="child-title-testimoni">{dataTestimoni?.subTitle}</p>
        </div>

        {/* ==================================
            LOADING STATE
        ================================== */}

        {isLoading && (
          <div
            className="student-testimoni-loading"
            aria-busy="true"
            aria-label="Memuat testimoni siswa">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="student-testimoni-skeleton" />
            ))}
          </div>
        )}

        {/* ERROR STATE */}
        {!isLoading && hasError && (
          <p className="student-testimoni-empty">
            Testimoni siswa belum dapat dimuat.
          </p>
        )}

        {/* EMPTY STATE */}
        {!isLoading && !hasError && totalImages === 0 && (
          <p className="student-testimoni-empty">
            Testimoni siswa belum tersedia.
          </p>
        )}

        {/* ==================================
            SWIPER CAROUSEL
        ================================== */}

        {!isLoading && totalImages > 0 && (
          <div className="student-testimoni-carousel">
            <div className="student-testimoni-track">
              {/* DESKTOP PREVIOUS BUTTON */}
              {totalPages > 1 && (
                <button
                  type="button"
                  className="
                    student-testimoni-nav
                    student-testimoni-nav-prev
                  "
                  onClick={previousSlide}
                  aria-label="Testimoni sebelumnya">
                  <ChevronLeft size={23} strokeWidth={2.2} />
                </button>
              )}

              {/* SWIPER */}
              <Swiper
                modules={[A11y]}
                onSwiper={syncSwiper}
                onSlideChange={syncSwiper}
                onSnapIndexChange={syncSwiper}
                onSnapGridLengthChange={syncSwiper}
                onBreakpoint={syncSwiper}
                onResize={syncSwiper}
                slidesPerView={2}
                slidesPerGroup={1}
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
                    spaceBetween: 10,
                  },
                  640: {
                    slidesPerView: 2,
                    spaceBetween: 14,
                  },
                  768: {
                    slidesPerView: 2,
                    spaceBetween: 18,
                  },
                  1024: {
                    slidesPerView: 3,
                    spaceBetween: 20,
                  },
                  1280: {
                    slidesPerView: 4,
                    spaceBetween: 22,
                  },
                }}
                className="student-testimoni-swiper">
                {dataListTestimoni.map((item, index) => (
                  <SwiperSlide key={item.id ?? `${item.url_image}-${index}`}>
                    <button
                      type="button"
                      className="student-testimoni-card"
                      onClick={(event) => openLightbox(index, event)}
                      aria-label={`Perbesar testimoni ${
                        item.title || index + 1
                      }`}>
                      <div className="student-testimoni-image-wrapper">
                        <img
                          loading="lazy"
                          decoding="async"
                          draggable={false}
                          src={item.url_image}
                          alt={`Testimoni dari ${
                            item.title || "siswa Alfa Privat"
                          }`}
                          className="img-testimoni-siswa"
                        />

                        {/* GLASS REFLECTION */}
                        <span
                          className="student-testimoni-reflection"
                          aria-hidden="true"
                        />

                        {/* ZOOM ICON */}
                        <span
                          className="student-testimoni-zoom"
                          aria-hidden="true">
                          <ZoomIn size={19} strokeWidth={2} />
                        </span>
                      </div>
                    </button>
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* DESKTOP NEXT BUTTON */}
              {totalPages > 1 && (
                <button
                  type="button"
                  className="
                    student-testimoni-nav
                    student-testimoni-nav-next
                  "
                  onClick={nextSlide}
                  aria-label="Testimoni berikutnya">
                  <ChevronRight size={23} strokeWidth={2.2} />
                </button>
              )}
            </div>

            {/* ==================================
                CUSTOM PAGINATION
            ================================== */}

            {totalPages > 1 && (
              <div className="student-testimoni-controls">
                {/* MOBILE PREVIOUS */}
                <button
                  type="button"
                  className="
                    student-testimoni-nav
                    student-testimoni-mobile-nav
                  "
                  onClick={previousSlide}
                  aria-label="Testimoni sebelumnya">
                  <ChevronLeft size={19} />
                </button>

                {/* PAGINATION BULLETS */}
                <div
                  className="student-testimoni-pagination"
                  aria-label="Halaman testimoni siswa">
                  {Array.from({ length: totalPages }).map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      className={`student-testimoni-bullet ${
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
                  className="
                    student-testimoni-nav
                    student-testimoni-mobile-nav
                  "
                  onClick={nextSlide}
                  aria-label="Testimoni berikutnya">
                  <ChevronRight size={19} />
                </button>
              </div>
            )}

            {/* SWIPE INSTRUCTION */}
            <p className="student-testimoni-swipe-note">
              {totalPages > 1
                ? "Geser untuk melihat lainnya • Klik foto untuk memperbesar"
                : "Klik foto untuk memperbesar"}
            </p>
          </div>
        )}
      </section>

      {/* ======================================
          LIQUID GLASS LIGHTBOX
      ====================================== */}

      {createPortal(
        <dialog
          ref={dialogRef}
          className="student-testimoni-lightbox"
          aria-label={selectedItem?.title || "Detail testimoni siswa"}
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
            <div className="student-testimoni-lightbox-panel">
              {/* GLASS REFLECTION */}
              <span
                className="student-testimoni-lightbox-reflection"
                aria-hidden="true"
              />

              {/* LIGHTBOX HEADER */}
              <div className="student-testimoni-lightbox-header">
                <div className="student-testimoni-lightbox-heading">
                  <h3>{selectedItem.title || "Testimoni Siswa"}</h3>

                  <p aria-live="polite">
                    Alfa Privat • {selectedIndex + 1} dari {totalImages}
                  </p>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  className="student-testimoni-lightbox-close"
                  onClick={closeLightbox}
                  aria-label="Tutup testimoni">
                  <X size={22} strokeWidth={2} />
                </button>
              </div>

              {/* LARGE IMAGE VIEWER */}
              <div
                className="student-testimoni-lightbox-viewer"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                onTouchCancel={() => {
                  touchStartRef.current = null;
                }}>
                <img
                  key={selectedIndex}
                  src={selectedItem.url_image}
                  alt={`Testimoni ${selectedItem.title || "siswa Alfa Privat"}`}
                  className="student-testimoni-lightbox-image"
                  decoding="async"
                  draggable={false}
                />
              </div>

              {/* LIGHTBOX FOOTER */}
              <div className="student-testimoni-lightbox-footer">
                <button
                  type="button"
                  className="student-testimoni-lightbox-arrow"
                  onClick={previousImage}
                  disabled={totalImages <= 1}
                  aria-label="Foto testimoni sebelumnya">
                  <ChevronLeft size={23} />
                </button>

                <div className="student-testimoni-lightbox-caption">
                  <span>
                    {selectedIndex + 1} / {totalImages}
                  </span>

                  {totalImages > 1 && (
                    <small>Geser untuk melihat lainnya</small>
                  )}
                </div>

                <button
                  type="button"
                  className="student-testimoni-lightbox-arrow"
                  onClick={nextImage}
                  disabled={totalImages <= 1}
                  aria-label="Foto testimoni berikutnya">
                  <ChevronRight size={23} />
                </button>
              </div>
            </div>
          )}
        </dialog>,
        document.body,
      )}
    </>
  );
};

export default Testimoni;
