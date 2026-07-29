import React, { useState } from "react";
import iconBtn from "../../assets/btn call.webp";
import logoAlfa from "../../assets/logo alfa.png";
import { selectContactCsData } from "../../lib/features/contactCsSlice";
import { useAppSelector } from "../../lib/hooks";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const contactData = useAppSelector(selectContactCsData);
  const finalUrl = contactData?.linkCTA;

  const handleToHome = () => {
    window.location.href = "/";
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <React.Fragment>
      <div className="super-parent-container">
        <div className="container-navbar">
          <img
            loading="eager"
            src={logoAlfa}
            alt="Logo Alfa Privat - Solusi Belajar Terbaik"
            className="logo-navbar"
            onClick={handleToHome}
          />
          <div
            className={`hamburger ${menuOpen ? "open" : ""}`}
            onClick={toggleMenu}>
            <div className={`line ${menuOpen ? "line1" : ""}`}></div>
            <div className={`line ${menuOpen ? "line2" : ""}`}></div>
            <div className={`line ${menuOpen ? "line3" : ""}`}></div>
          </div>
          <ul className={`parent-item-navbar ${menuOpen ? "open" : ""}`}>
            <li className="item-navbar">
              <a href="#tentangkami">Tentang Kami</a>
            </li>
            <li className="item-navbar">
              <a href="#testimoni">Testimoni</a>
            </li>
            <li className="item-navbar">
              <a href="#gallery">Gallery</a>
            </li>
            <li className="item-navbar">
              <a href="#faq">FAQ</a>
            </li>
            <li>
              <a href={finalUrl} className="btn-navbar">
                <img
                  loading="eager"
                  className="icon-btn-konsul"
                  src={iconBtn}
                  alt="Ikon Tombol Konsultasi - Hubungi Kami untuk Info Lebih Lanjut"
                />{" "}
                Konsultasi
              </a>
            </li>
          </ul>
        </div>
      </div>
    </React.Fragment>
  );
};

export default Navbar;
