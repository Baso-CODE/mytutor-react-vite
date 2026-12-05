import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";

import { A11y, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import { getDataGalleryBelajar } from "../../Request/GalleryBelajar/getDataGalleryBelajar.request";
import { getDataListGalleryBelajar } from "../../Request/GalleryBelajar/getDataListGalleryBelajar.request";

import "swiper/css";
import "./Gallery.css";

// ==========================================
// GALLERY COMPONENT
// ==========================================

const Gallery = () => {
  // ==========================================
  // API DATA
  // ==========================================

  const [galleryBelajar, setGalleryBelajar] = useState(null);
  const [listGalleryBelajar, setListGalleryBelajar] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  // ==========================================
  // SWIPER STATE
  // ==========================================

  const swiperRef = useRef(null);

  const [activePage, setActivePage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  // ==========================================
  // LIGHTBOX STATE
  // ==========================================

  const [selectedIndex, setSelectedIndex] = useState(null);

  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);
  const touchStartRef = useRef(null);

  const isOpen = selectedIndex !== null;
  const totalImages = listGalleryBelajar.length;

  const selectedItem =
    selectedIndex !== null ? listGalleryBelajar[selectedIndex] : null;

  // ==========================================
  // FETCH GALLERY DATA
  // ==========================================

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        const [headerResult, galleryResult] = await Promise.all([
          getDataGalleryBelajar(),
          getDataListGalleryBelajar(),
        ]);

        if (!isMounted) return;

        const header = Array.isArray(headerResult?.data)
          ? headerResult.data[0]
          : null;

        const images = Array.isArray(galleryResult?.data)
          ? galleryResult.data.filter((item) => item?.url_image)
          : [];

        setGalleryBelajar(header);
        setListGalleryBelajar(images);
        setHasError(false);
      } catch (error) {
        console.error("Gagal mengambil data Gallery Belajar:", error);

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

  // ==========================================
  // SWIPER SYNCHRONIZATION
  // ==========================================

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

  // ==========================================
  // LIGHTBOX NAVIGATION
  // ==========================================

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

  // ==========================================
  // NATIVE DIALOG + KEYBOARD + AUTOPLAY
  // ==========================================

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!isOpen || !dialog || !totalImages) return;

    const swiper = swiperRef.current;

    const previousOverflow = document.body.style.overflow;
    const wasAutoplayRunning = Boolean(swiper?.autoplay?.running);

    // Hentikan autoplay ketika lightbox terbuka.
    swiper?.autoplay?.stop();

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

      // Kembalikan fokus ke gambar yang sebelumnya diklik.
      previousFocusRef.current?.focus?.();

      // Lanjutkan autoplay apabila sebelumnya aktif.
      if (swiper && !swiper.destroyed && wasAutoplayRunning) {
        swiper.autoplay?.start();
      }
    };
  }, [isOpen, totalImages]);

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
      <section id="gallery" className="container-gallery">
        {/* HEADER */}
        <div className="gallery-header">
          <h2 className="title-gallery">
            {galleryBelajar?.title || "Galeri Belajar"}
          </h2>

          <p className="child-title-testimoni gallery-subtitle">
            {galleryBelajar?.subTitle}
          </p>
        </div>

        {/* LOADING STATE */}
        {isLoading && (
          <div
            className="gallery-loading"
            aria-busy="true"
            aria-label="Memuat galeri belajar">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="gallery-skeleton" />
            ))}
          </div>
        )}

        {/* ERROR STATE */}
        {!isLoading && hasError && (
          <p className="gallery-empty">Galeri belajar belum dapat dimuat.</p>
        )}

        {/* EMPTY STATE */}
        {!isLoading && !hasError && totalImages === 0 && (
          <p className="gallery-empty">Foto galeri belajar belum tersedia.</p>
        )}

        {/* ======================================
            SWIPER CAROUSEL
        ====================================== */}

        {!isLoading && totalImages > 0 && (
          <div className="gallery-carousel">
            <div className="gallery-carousel-track">
              {/* DESKTOP PREVIOUS */}
              {totalPages > 1 && (
                <button
                  type="button"
                  className="gallery-nav gallery-nav-prev"
                  onClick={previousSlide}
                  aria-label="Galeri sebelumnya">
                  <ChevronLeft size={23} strokeWidth={2.2} />
                </button>
              )}

              {/* SWIPER */}
              <Swiper
                modules={[Autoplay, A11y]}
                onSwiper={syncSwiper}
                onSlideChange={syncSwiper}
                onSnapGridLengthChange={syncSwiper}
                onBreakpoint={syncSwiper}
                onResize={syncSwiper}
                slidesPerView={1}
                slidesPerGroup={1}
                spaceBetween={12}
                speed={600}
                grabCursor
                rewind
                watchOverflow
                preventClicks
                preventClicksPropagation
                autoplay={
                  totalImages > 1 &&
                  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
                    ? {
                        delay: 4500,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                      }
                    : false
                }
                a11y={{
                  enabled: true,
                }}
                breakpoints={{
                  320: {
                    slidesPerView: 1,
                    spaceBetween: 12,
                  },
                  480: {
                    slidesPerView: 2,
                    spaceBetween: 14,
                  },
                  768: {
                    slidesPerView: 2,
                    spaceBetween: 18,
                  },
                  1024: {
                    slidesPerView: 3,
                    spaceBetween: 22,
                  },
                  1280: {
                    slidesPerView: 3,
                    spaceBetween: 24,
                  },
                }}
                className="gallery-swiper">
                {listGalleryBelajar.map((item, index) => (
                  <SwiperSlide key={item.id ?? `${item.url_image}-${index}`}>
                    <button
                      type="button"
                      className="gallery-card"
                      onClick={(event) => openLightbox(index, event)}
                      aria-label={`Perbesar foto ${
                        item.title || `Galeri ${index + 1}`
                      }`}>
                      <div className="gallery-image-wrapper">
                        <img
                          loading="lazy"
                          decoding="async"
                          draggable={false}
                          className="img-gallery"
                          src={item.url_image}
                          alt={
                            item.title
                              ? `Galeri Belajar My Tutor - ${item.title}`
                              : `Galeri kegiatan belajar My Tutor ${index + 1}`
                          }
                        />

                        {/* GLASS REFLECTION */}
                        <span
                          className="gallery-card-reflection"
                          aria-hidden="true"
                        />

                        {/* ZOOM ICON */}
                        <span className="gallery-zoom-icon" aria-hidden="true">
                          <ZoomIn size={19} strokeWidth={2} />
                        </span>
                      </div>
                    </button>
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* DESKTOP NEXT */}
              {totalPages > 1 && (
                <button
                  type="button"
                  className="gallery-nav gallery-nav-next"
                  onClick={nextSlide}
                  aria-label="Galeri berikutnya">
                  <ChevronRight size={23} strokeWidth={2.2} />
                </button>
              )}
            </div>

            {/* ==================================
                CUSTOM PAGINATION
            ================================== */}

            {totalPages > 1 && (
              <div className="gallery-controls">
                {/* MOBILE PREVIOUS */}
                <button
                  type="button"
                  className="gallery-nav gallery-mobile-nav"
                  onClick={previousSlide}
                  aria-label="Galeri sebelumnya">
                  <ChevronLeft size={19} strokeWidth={2.2} />
                </button>

                {/* PAGINATION BULLETS */}
                <div className="gallery-pagination" aria-label="Halaman galeri">
                  {Array.from({ length: totalPages }).map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      className={`gallery-pagination-button ${
                        activePage === index ? "is-active" : ""
                      }`}
                      onClick={() => goToPage(index)}
                      aria-label={`Lihat halaman galeri ${index + 1}`}
                      aria-current={activePage === index ? "true" : undefined}>
                      <span />
                    </button>
                  ))}
                </div>

                {/* MOBILE NEXT */}
                <button
                  type="button"
                  className="gallery-nav gallery-mobile-nav"
                  onClick={nextSlide}
                  aria-label="Galeri berikutnya">
                  <ChevronRight size={19} strokeWidth={2.2} />
                </button>
              </div>
            )}

            <p className="gallery-swipe-note">
              {totalPages > 1
                ? "Geser untuk melihat lainnya • Klik foto untuk memperbesar"
                : "Klik foto untuk memperbesar"}
            </p>
          </div>
        )}
      </section>

      {/* ======================================
          LIQUID GLASS LIGHTBOX POPUP
      ====================================== */}

      {createPortal(
        <dialog
          ref={dialogRef}
          className="gallery-lightbox"
          aria-label={selectedItem?.title || "Detail Galeri Belajar"}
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
            <div className="gallery-lightbox-panel">
              {/* GLASS REFLECTION */}
              <span
                className="gallery-lightbox-reflection"
                aria-hidden="true"
              />

              {/* LIGHTBOX HEADER */}
              <div className="gallery-lightbox-header">
                <div className="gallery-lightbox-heading">
                  <h3>{selectedItem.title || "Galeri Belajar"}</h3>

                  <p aria-live="polite">
                    My Tutor by Alfa Privat • {selectedIndex + 1} dari{" "}
                    {totalImages}
                  </p>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  className="gallery-lightbox-close"
                  onClick={closeLightbox}
                  aria-label="Tutup galeri">
                  <X size={22} strokeWidth={2} />
                </button>
              </div>

              {/* LARGE IMAGE VIEWER */}
              <div
                className="gallery-lightbox-viewer"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                onTouchCancel={() => {
                  touchStartRef.current = null;
                }}>
                <img
                  key={selectedIndex}
                  src={selectedItem.url_image}
                  alt={
                    selectedItem.title || `Galeri belajar ${selectedIndex + 1}`
                  }
                  className="gallery-lightbox-image"
                  decoding="async"
                  draggable={false}
                />
              </div>

              {/* LIGHTBOX FOOTER */}
              <div className="gallery-lightbox-footer">
                <button
                  type="button"
                  className="gallery-lightbox-arrow"
                  onClick={previousImage}
                  disabled={totalImages <= 1}
                  aria-label="Foto galeri sebelumnya">
                  <ChevronLeft size={23} strokeWidth={2.2} />
                </button>

                <div className="gallery-lightbox-caption">
                  <span>
                    {selectedIndex + 1} / {totalImages}
                  </span>

                  {totalImages > 1 && (
                    <small>Geser untuk melihat lainnya</small>
                  )}
                </div>

                <button
                  type="button"
                  className="gallery-lightbox-arrow"
                  onClick={nextImage}
                  disabled={totalImages <= 1}
                  aria-label="Foto galeri berikutnya">
                  <ChevronRight size={23} strokeWidth={2.2} />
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

export default Gallery;
