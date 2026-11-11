import { useEffect, useRef, useState } from "react";
import { FaWhatsapp, FaXmark } from "react-icons/fa6";

import diskon from "../../assets/diskon alfa.webp";

import { selectContactCsData } from "../../lib/features/contactCsSlice";
import { useAppSelector } from "../../lib/hooks";

import { getDataListCTAFooter } from "../../Request/FooterCTA/getDataListFooterCTA.request";

import "./FloatWa.css";

const FloatWa = () => {
  // ==========================================
  // REDUX CONTACT DATA
  // ==========================================

  const contactData = useAppSelector(selectContactCsData);
  const finalUrl = contactData?.linkCTA;

  // ==========================================
  // STATE
  // ==========================================

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [dataListCTABottom, setDataListCTABottom] = useState([]);

  const closeTimerRef = useRef(null);
  const modalRef = useRef(null);
  const triggerRef = useRef(null);

  // ==========================================
  // FETCH CUSTOMER SERVICE
  // ==========================================

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        const result = await getDataListCTAFooter();

        if (isMounted) {
          setDataListCTABottom(Array.isArray(result?.data) ? result.data : []);
        }
      } catch (error) {
        console.error("Gagal mengambil daftar Customer Service:", error);
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, []);

  // ==========================================
  // OPEN MODAL
  // ==========================================

  const openModal = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    setIsClosing(false);
    setIsModalOpen(true);
  };

  // ==========================================
  // CLOSE MODAL
  // ==========================================

  const closeModal = () => {
    if (isClosing || !isModalOpen) return;

    setIsClosing(true);

    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
    }

    closeTimerRef.current = setTimeout(() => {
      setIsModalOpen(false);
      setIsClosing(false);
      closeTimerRef.current = null;
      triggerRef.current?.focus();
    }, 260);
  };

  // ==========================================
  // KEYBOARD + OUTSIDE CLICK
  // ==========================================

  useEffect(() => {
    if (!isModalOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeModal();
      }
    };

    const handlePointerDown = (event) => {
      const target = event.target;

      if (
        modalRef.current?.contains(target) ||
        triggerRef.current?.contains(target)
      ) {
        return;
      }

      closeModal();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isModalOpen, isClosing]);

  // ==========================================
  // FOCUS + TIMER CLEANUP
  // ==========================================

  useEffect(() => {
    if (isModalOpen && !isClosing) {
      modalRef.current?.querySelector("button")?.focus();
    }
  }, [isModalOpen, isClosing]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <div className="mytutor-wa-root">
      {/* ======================================
          DISCOUNT PROMO IMAGE
      ====================================== */}

      {finalUrl && (
        <a
          className="mytutor-wa-promo"
          href={finalUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Lihat penawaran diskon Alfa Privat melalui WhatsApp">
          <img
            loading="lazy"
            className="mytutor-wa-promo-image"
            src={diskon}
            alt="Promo diskon Alfa Privat"
          />
        </a>
      )}

      {/* ======================================
          FLOATING GLASS POPUP
      ====================================== */}

      {isModalOpen && (
        <div
          ref={modalRef}
          className={`mytutor-wa-popup ${
            isClosing ? "is-closing" : "is-opening"
          }`}
          role="dialog"
          aria-modal="false"
          aria-label="Pilih Customer Service">
          {/* GLASS REFLECTION */}
          <div aria-hidden="true" className="mytutor-wa-popup-reflection" />

          {/* AMBIENT GLASS LIGHT */}
          <div aria-hidden="true" className="mytutor-wa-popup-glow" />

          {/* CONTENT */}
          <div className="mytutor-wa-popup-inner">
            {/* HEADER */}
            <div className="mytutor-wa-popup-header">
              <div className="mytutor-wa-popup-heading">
                <h3>Pilih Customer Service</h3>

                <p>Konsultasikan kebutuhan belajar melalui WhatsApp.</p>
              </div>

              <button
                type="button"
                className="mytutor-wa-close"
                onClick={closeModal}
                aria-label="Tutup pilihan Customer Service">
                <FaXmark aria-hidden="true" />
              </button>
            </div>

            {/* SEPARATOR */}
            <div className="mytutor-wa-divider" />

            {/* CUSTOMER SERVICE LIST */}
            <ul className="mytutor-wa-service-list">
              {dataListCTABottom.map((item, index) => (
                <li
                  key={item?.id ?? `${item?.adminName}-${index}`}
                  className="mytutor-wa-service-item">
                  <a
                    href={item?.linkCTA || undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mytutor-wa-service-link ${
                      !item?.linkCTA ? "is-disabled" : ""
                    }`}
                    aria-disabled={!item?.linkCTA}
                    onClick={(event) => {
                      if (!item?.linkCTA) {
                        event.preventDefault();
                      }
                    }}>
                    {/* GREEN GLASS ICON */}
                    <span className="mytutor-wa-service-icon">
                      <FaWhatsapp aria-hidden="true" />
                    </span>

                    {/* CONTACT DETAIL */}
                    <span className="mytutor-wa-service-info">
                      <span className="mytutor-wa-service-name">
                        {item?.adminName || "Customer Service"}
                      </span>

                      {item?.phoneNumber && (
                        <span className="mytutor-wa-service-phone">
                          {item.phoneNumber}
                        </span>
                      )}

                      <span className="mytutor-wa-service-role">
                        Customer Service
                      </span>
                    </span>

                    {/* ARROW */}
                    <span
                      className="mytutor-wa-service-arrow"
                      aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </li>
              ))}

              {/* FALLBACK WHEN API LIST IS EMPTY */}
              {dataListCTABottom.length === 0 && (
                <li className="mytutor-wa-empty">
                  {finalUrl ? (
                    <a
                      href={finalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mytutor-wa-fallback-link">
                      <FaWhatsapp aria-hidden="true" />
                      <span>Hubungi Customer Service</span>
                    </a>
                  ) : (
                    <span>Kontak Customer Service belum tersedia.</span>
                  )}
                </li>
              )}
            </ul>
          </div>
        </div>
      )}

      {/* ======================================
          FLOATING WHATSAPP TRIGGER
      ====================================== */}

      <div className="mytutor-wa-trigger-row">
        {/* GLASS LABEL */}
        <span className="mytutor-wa-label">Chat With Us</span>

        {/* GREEN LIQUID GLASS BUTTON */}
        <button
          ref={triggerRef}
          type="button"
          className={`mytutor-wa-trigger ${isModalOpen ? "is-active" : ""}`}
          onClick={() => {
            if (isModalOpen) {
              closeModal();
            } else {
              openModal();
            }
          }}
          aria-label={
            isModalOpen
              ? "Tutup Customer Service"
              : "Buka pilihan Customer Service"
          }
          aria-expanded={isModalOpen}
          aria-haspopup="dialog">
          {/* GLASS HIGHLIGHT */}
          <span aria-hidden="true" className="mytutor-wa-trigger-highlight" />

          {/* REFRACTIVE EDGE */}
          <span aria-hidden="true" className="mytutor-wa-trigger-refraction" />

          {/* ICON */}
          <span className="mytutor-wa-trigger-icon">
            {isModalOpen ? (
              <FaXmark aria-hidden="true" />
            ) : (
              <FaWhatsapp aria-hidden="true" />
            )}
          </span>
        </button>
      </div>
    </div>
  );
};

export default FloatWa;
