import { useEffect, useRef, useState } from "react";

import iconBtn from "../../assets/btn call.webp";
import logoAlfa from "../../assets/logo alfa.webp";

import RotatingCTA from "../RotatingCTA/RotatingCTA";
import "./Navbar.css";

// ==========================================
// NAVIGATION DATA
// ==========================================

const navLinks = [
  {
    label: "Home",
    href: "/",
    icon: "home",
  },
  {
    label: "Tentang Kami",
    mobileLabel: "Tentang",
    href: "/#tentangkami",
    icon: "users",
  },
  {
    label: "Testimoni",
    href: "/#testimoni",
    icon: "heart",
  },
  {
    label: "Gallery",
    href: "/#gallery",
    icon: "gallery",
  },
  {
    label: "FAQ",
    href: "/#faq",
    icon: "help",
  },
];

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

// ==========================================
// SVG ICONS
// Tidak membutuhkan library tambahan
// ==========================================

const NavIcon = ({ name, size = 21 }) => {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.9,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  switch (name) {
    case "home":
      return (
        <svg {...common}>
          <path d="m3 10 9-7 9 7" />
          <path d="M5 9v12h14V9" />
          <path d="M9 21v-7h6v7" />
        </svg>
      );

    case "users":
      return (
        <svg {...common}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );

    case "heart":
      return (
        <svg {...common}>
          <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
          <path d="M7 11h3l1.5-2 2 5 1.5-3h2" />
        </svg>
      );

    case "gallery":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="m21 15-5-5L5 21" />
          <path d="m12 14 2 2" />
        </svg>
      );

    case "help":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M9.7 9a2.6 2.6 0 1 1 4.4 2c-.7.6-2.1 1.2-2.1 2.5" />
          <path d="M12 17h.01" />
        </svg>
      );

    case "phone":
      return (
        <svg {...common}>
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 2.9a2 2 0 0 1-.6 1.7L7.1 10a16 16 0 0 0 6.9 6.9l1.7-1.9a2 2 0 0 1 1.7-.6l2.9.5a2 2 0 0 1 1.7 2Z" />
        </svg>
      );

    default:
      return null;
  }
};

// ==========================================
// ACTIVE LINK HELPERS
// ==========================================

const getActiveHref = () => {
  if (typeof window === "undefined") {
    return "/";
  }

  if (window.location.pathname !== "/") {
    return "";
  }

  const hash = window.location.hash;

  if (!hash) return "/";

  const current = `/${hash}`;

  return navLinks.some((link) => link.href === current) ? current : "/";
};

// ==========================================
// NAVBAR
// ==========================================

const Navbar = () => {
  // const contactData = useAppSelector(selectContactCsData);
  // const finalUrl = contactData?.linkCTA;

  const [activeHref, setActiveHref] = useState(getActiveHref);
  const [scrolled, setScrolled] = useState(false);

  const [glassPosition, setGlassPosition] = useState(() => {
    const index = navLinks.findIndex((item) => item.href === getActiveHref());

    return Math.max(0, index);
  });

  const [isDragging, setIsDragging] = useState(false);

  const mobileNavRef = useRef(null);
  const pointerRef = useRef(null);
  const suppressClickRef = useRef(false);

  // ========================================
  // SCROLL NAVBAR
  // ========================================

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // ========================================
  // HASH / URL SYNCHRONIZATION
  // ========================================

  useEffect(() => {
    const syncActive = () => {
      setActiveHref(getActiveHref());
    };

    syncActive();

    window.addEventListener("hashchange", syncActive);
    window.addEventListener("popstate", syncActive);

    return () => {
      window.removeEventListener("hashchange", syncActive);
      window.removeEventListener("popstate", syncActive);
    };
  }, []);

  // ========================================
  // SYNC GLASS WITH ACTIVE MENU
  // ========================================

  const [syncedKey, setSyncedKey] = useState(`${activeHref}|${isDragging}`);
  const currentSyncKey = `${activeHref}|${isDragging}`;

  if (syncedKey !== currentSyncKey) {
    setSyncedKey(currentSyncKey);

    if (!isDragging) {
      const index = navLinks.findIndex((link) => link.href === activeHref);

      if (index >= 0) {
        setGlassPosition(index);
      }
    }
  }

  // ========================================
  // GET POINTER POSITION
  // ========================================

  const getPointerIndex = (clientX) => {
    const nav = mobileNavRef.current;

    if (!nav) return 0;

    const rect = nav.getBoundingClientRect();

    const padding = 6;

    const width = Math.max(1, rect.width - padding * 2);

    const itemWidth = width / navLinks.length;

    const relativeX = clientX - rect.left - padding;

    return clamp(relativeX / itemWidth - 0.5, 0, navLinks.length - 1);
  };

  // ========================================
  // POINTER DOWN
  // ========================================

  const handlePointerDown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) {
      return;
    }

    pointerRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      moved: false,
    };

    suppressClickRef.current = false;
  };

  // ========================================
  // POINTER MOVE
  // ========================================

  const handlePointerMove = (event) => {
    const pointer = pointerRef.current;

    if (!pointer) return;

    if (pointer.pointerId !== event.pointerId) {
      return;
    }

    const deltaX = event.clientX - pointer.startX;
    const deltaY = event.clientY - pointer.startY;

    if (!pointer.moved) {
      // Biarkan scroll vertikal berjalan normal.
      if (Math.abs(deltaX) < 9 || Math.abs(deltaX) <= Math.abs(deltaY) * 1.25) {
        return;
      }

      pointer.moved = true;

      setIsDragging(true);

      if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.setPointerCapture(event.pointerId);
      }
    }

    suppressClickRef.current = true;

    setGlassPosition(getPointerIndex(event.clientX));
  };

  // ========================================
  // POINTER UP
  // ========================================

  const handlePointerUp = (event) => {
    const pointer = pointerRef.current;

    if (!pointer) return;

    if (pointer.pointerId !== event.pointerId) {
      return;
    }

    pointerRef.current = null;

    if (!pointer.moved) {
      return;
    }

    const index = clamp(
      Math.round(getPointerIndex(event.clientX)),
      0,
      navLinks.length - 1,
    );

    const selected = navLinks[index];

    setGlassPosition(index);
    setActiveHref(selected.href);
    setIsDragging(false);

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    // Navigasi setelah swipe selesai
    navigateTo(selected.href);
  };

  // ========================================
  // POINTER CANCEL
  // ========================================

  const handlePointerCancel = () => {
    pointerRef.current = null;

    setIsDragging(false);

    const index = navLinks.findIndex((link) => link.href === activeHref);

    setGlassPosition(Math.max(0, index));
  };

  // ========================================
  // NAVIGATION
  // ========================================

  const navigateTo = (href) => {
    // HOME: scroll ke atas tanpa reload halaman
    if (href === "/") {
      // Hapus hash tanpa memicu reload
      if (window.location.hash) {
        window.history.pushState(null, "", "/");
      }

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      return;
    }

    // MENU SECTION: Tentang, Testimoni, Gallery, FAQ
    const hashIndex = href.indexOf("#");

    if (hashIndex !== -1) {
      const hash = href.slice(hashIndex);
      const sectionId = decodeURIComponent(hash.slice(1));
      const target = document.getElementById(sectionId);

      if (target) {
        // Update URL tanpa reload
        window.history.pushState(null, "", hash);

        // Smooth scroll menuju section
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }

      return;
    }

    // Navigasi halaman berbeda jika diperlukan
    window.location.assign(href);
  };

  const handleNavClick = (event, href, index) => {
    event.preventDefault();

    // Abaikan click yang muncul setelah swipe
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      return;
    }

    setActiveHref(href);
    setGlassPosition(index);

    navigateTo(href);
  };

  // ========================================
  // RENDER
  // ========================================

  return (
    <>
      {/* =====================================
          TOP NAVBAR
      ===================================== */}
      <header className="mytutor-navbar-header">
        <div
          className={`mytutor-navbar-glass ${scrolled ? "is-scrolled" : ""}`}>
          <div className="mytutor-navbar-reflection" />

          {/* LOGO */}
          <a
            href="/"
            className="mytutor-navbar-logo"
            aria-label="Beranda My Tutor"
            onClick={(event) => handleNavClick(event, "/", 0)}>
            <img
              loading="eager"
              src={logoAlfa}
              alt="My Tutor by Alfa Privat"
              width={160}
              height={55}
            />
          </a>

          {/* DESKTOP NAVIGATION */}
          <nav className="mytutor-desktop-nav" aria-label="Navigasi utama">
            {navLinks.slice(1).map((link, index) => {
              const isActive = activeHref === link.href;

              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`mytutor-desktop-link ${
                    isActive ? "is-active" : ""
                  }`}
                  aria-current={isActive ? "location" : undefined}
                  onClick={(event) =>
                    handleNavClick(event, link.href, index + 1)
                  }>
                  {link.label}
                </a>
              );
            })}
          </nav>

          <RotatingCTA className="mytutor-navbar-consult">
            <img src={iconBtn} alt="" width={20} height={20} />
            <span>Konsultasi</span>
          </RotatingCTA>
        </div>
      </header>

      {/* =====================================
          MOBILE BOTTOM LIQUID GLASS
      ===================================== */}
      <div className="mytutor-bottom-navbar">
        <div className="mytutor-bottom-inner">
          {/* GLASS NAV */}
          <nav
            ref={mobileNavRef}
            className="mytutor-mobile-glass-nav"
            aria-label="Navigasi mobile"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}>
            {/* REFLECTION SURFACE */}
            <div className="mytutor-glass-surface" aria-hidden="true" />

            {/* MOVING LIQUID INDICATOR */}
            <div className="mytutor-indicator-track" aria-hidden="true">
              <div
                className={`mytutor-liquid-indicator ${
                  isDragging ? "is-dragging" : ""
                }`}
                style={{
                  width: `${100 / navLinks.length}%`,
                  transform: `translate3d(${glassPosition * 100}%, 0, 0)`,
                }}>
                <span className="mytutor-liquid-highlight" />
                <span className="mytutor-liquid-refraction" />
                <span className="mytutor-liquid-bottomlight" />
              </div>
            </div>

            {/* NAVIGATION ITEMS */}
            {navLinks.map((link, index) => {
              const isActive = activeHref === link.href;

              const proximity = Math.max(
                0,
                1 - Math.abs(glassPosition - index),
              );

              const scale = 1 + proximity * 0.17;
              const translateY = proximity * -2;

              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-label={link.label}
                  aria-current={isActive ? "location" : undefined}
                  className={`mytutor-mobile-item ${
                    isActive ? "is-active" : ""
                  }`}
                  onClick={(event) => handleNavClick(event, link.href, index)}>
                  <span
                    className={`mytutor-mobile-icon ${
                      isDragging ? "is-dragging" : ""
                    }`}
                    style={{
                      transform: `translateY(${translateY}px) scale(${scale})`,
                      color: proximity > 0.55 ? "#0455c0" : undefined,
                    }}>
                    <NavIcon name={link.icon} />
                  </span>

                  <span
                    className="mytutor-mobile-label"
                    style={{
                      transform: `scale(${1 + proximity * 0.04})`,
                    }}>
                    {link.mobileLabel || link.label}
                  </span>
                </a>
              );
            })}
          </nav>

          {/* =====================================
    MOBILE CONSULTATION BUTTON
    ROTATING CUSTOMER SERVICE
===================================== */}
          <RotatingCTA
            className="mytutor-mobile-consult"
            aria-label="Konsultasi WhatsApp">
            <NavIcon name="phone" size={23} />
          </RotatingCTA>
        </div>
      </div>
    </>
  );
};

export default Navbar;
