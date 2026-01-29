import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./SidebarNav.css";

const SidebarNav = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isDropdownOpen, setDropdownOpen] = useState(false); // State untuk menampilkan dropdown
  const [isDropdownOpenCta, setDropdownOpenCta] = useState(false); // State untuk menampilkan dropdown
  const [activeMenu, setActiveMenu] = useState(null); // State untuk menu yang aktif

  const toggleSidebar = () => {
    setSidebarOpen(!isSidebarOpen);
  };

  const toggleDropdown = (e) => {
    e.stopPropagation(); // Mencegah klik pada dropdown propagasi ke elemen lain
    setDropdownOpen(!isDropdownOpen); // Toggle dropdown
  };
  const toggleDropdownCta = (e) => {
    e.stopPropagation(); // Mencegah klik pada dropdown propagasi ke elemen lain
    setDropdownOpenCta(!isDropdownOpenCta); // Toggle dropdown
  };

  const handleMenuClick = (menuName) => {
    setActiveMenu(menuName); // Mengatur menu yang aktif saat diklik
  };

  return (
    <div className={`sidebar ${isSidebarOpen ? "open" : ""}`}>
      <div className="sidebar-header">
        <div className="parent-img-sidebar">
          <img
            loading="lazy"
            className="logo-sidebar"
            src="https://mytutor.alfaprivat.com/static/media/logo%20alfa.477b83977097e28134ff.png"
            alt="Logo"
          />
          <button className="hamburger" onClick={toggleSidebar}>
            &#9776; {/* Hamburger icon */}
          </button>
        </div>
      </div>
      <ul>
        <Link to={"/dashboard"}>
          <li
            className={`menu-sidebar ${
              activeMenu === "dashboard" ? "active" : ""
            }`}
            onClick={() => handleMenuClick("dashboard")}>
            <span className="material-symbols-outlined w-color">dashboard</span>{" "}
            Dashboard
          </li>
        </Link>
        {/* Menu Jumbotron dengan dropdown */}
        <li onClick={toggleDropdown}>
          <div
            className={`parent-menu-jumbotron ${
              activeMenu === "jumbotron" ? "active" : ""
            }`}
            onClick={() => handleMenuClick("jumbotron")}>
            <span className="material-symbols-outlined w-color">
              imagesmode
            </span>{" "}
            Jumbotron
            <span className="dropdown-icon">{isDropdownOpen ? "-" : "+"}</span>
          </div>
          <ul className={`dropdown ${isDropdownOpen ? "show" : ""}`}>
            <Link
              to={"/jumbotron-utama"}
              className="list-jumbotron"
              onClick={() => handleMenuClick("utama")}>
              • Utama
            </Link>
            <Link
              to={"/jumbotron-kota"}
              className="list-jumbotron"
              onClick={() => handleMenuClick("kota")}>
              • Kota
            </Link>
            <Link
              to={"/jumbotron-kabupaten"}
              className="list-jumbotron"
              onClick={() => handleMenuClick("kabupaten")}>
              • Kabupaten
            </Link>
            <Link
              to={"/jumbotron-kecamatan"}
              className="list-jumbotron"
              onClick={() => handleMenuClick("kecamatan")}>
              • Kecamatan
            </Link>
            <Link
              to={"/jumbotron-kelurahan"}
              className="list-jumbotron"
              onClick={() => handleMenuClick("kelurahan")}>
              • Kelurahan
            </Link>
          </ul>
        </li>
        {/* Menu lainnya */}
        <Link to={"/statistik"}>
          <li
            className={`menu-sidebar ${
              activeMenu === "statistik" ? "active" : ""
            }`}
            onClick={() => handleMenuClick("statistik")}>
            <span className="material-symbols-outlined w-color">
              monitoring
            </span>
            Statistik
          </li>
        </Link>
        <Link to={"/asal-sekolah-siswa"}>
          <li
            className={`menu-sidebar ${
              activeMenu === "asal_sekolah" ? "active" : ""
            }`}
            onClick={() => handleMenuClick("asal_sekolah")}>
            <span className="material-symbols-outlined w-color">school</span>
            Asal Sekolah Siswa
          </li>
        </Link>
        <Link to={"/about-alfa"}>
          <li
            className={`menu-sidebar ${activeMenu === "about" ? "active" : ""}`}
            onClick={() => handleMenuClick("about")}>
            <span className="material-symbols-outlined w-color">error</span>
            About Alfa
          </li>
        </Link>
        <Link to={"/sistem-belajar"}>
          <li
            className={`menu-sidebar ${
              activeMenu === "sistem_belajar" ? "active" : ""
            }`}
            onClick={() => handleMenuClick("sistem_belajar")}>
            <span className="material-symbols-outlined w-color">book_4</span>
            Sistem Belajar
          </li>
        </Link>
        <Link to={"/list-sekolah"}>
          <li
            className={`menu-sidebar ${
              activeMenu === "list_sekolah" ? "active" : ""
            }`}
            onClick={() => handleMenuClick("list_sekolah")}>
            <span className="material-symbols-outlined w-color">
              history_edu
            </span>
            List Sekolah
          </li>
        </Link>
        <Link to={"/kurikulum"}>
          <li
            className={`menu-sidebar ${
              activeMenu === "kurikulum" ? "active" : ""
            }`}
            onClick={() => handleMenuClick("kurikulum")}>
            <span className="material-symbols-outlined w-color">
              description
            </span>
            Kurikulum
          </li>
        </Link>
        <Link to={"/mata-pelajaran"}>
          <li
            className={`menu-sidebar ${
              activeMenu === "mata_pelajaran" ? "active" : ""
            }`}
            onClick={() => handleMenuClick("mata_pelajaran")}>
            <span className="material-symbols-outlined w-color">
              format_list_numbered
            </span>
            Mata Pelajaran
          </li>
        </Link>
        <Link to={"/alasan"}>
          <li
            className={`menu-sidebar ${
              activeMenu === "alasan" ? "active" : ""
            }`}
            onClick={() => handleMenuClick("alasan")}>
            <span className="material-symbols-outlined w-color">help</span>
            Alasan
          </li>
        </Link>
        <Link to={"/master-teacher"}>
          <li
            className={`menu-sidebar ${
              activeMenu === "master_teacher" ? "active" : ""
            }`}
            onClick={() => handleMenuClick("master_teacher")}>
            <span className="material-symbols-outlined w-color">person</span>
            Master Teacher
          </li>
        </Link>
        <Link to={"/faq"}>
          <li
            className={`menu-sidebar ${activeMenu === "faq" ? "active" : ""}`}
            onClick={() => handleMenuClick("faq")}>
            <span className="material-symbols-outlined w-color">live_help</span>
            FAQ
          </li>
        </Link>
        <Link to={"/testimonial"}>
          <li
            className={`menu-sidebar ${
              activeMenu === "testimoni" ? "active" : ""
            }`}
            onClick={() => handleMenuClick("testimoni")}>
            <span className="material-symbols-outlined w-color">
              celebration
            </span>
            Testimoni
          </li>
        </Link>
        <Link to={"/pendaftaran"}>
          <li
            className={`menu-sidebar ${
              activeMenu === "alur_pendaftaran" ? "active" : ""
            }`}
            onClick={() => handleMenuClick("alur_pendaftaran")}>
            <span className="material-symbols-outlined w-color">
              turn_sharp_right
            </span>
            Alur Pendaftaran
          </li>
        </Link>
        <Link to={"/keunggulan"}>
          <li
            className={`menu-sidebar ${
              activeMenu === "keunggulan" ? "active" : ""
            }`}
            onClick={() => handleMenuClick("keunggulan")}>
            <span className="material-symbols-outlined w-color">
              local_fire_department
            </span>
            Keunggulan
          </li>
        </Link>
        <Link to={"/gallery-belajar"}>
          <li
            className={`menu-sidebar ${
              activeMenu === "gallery_belajar" ? "active" : ""
            }`}
            onClick={() => handleMenuClick("gallery_belajar")}>
            <span className="material-symbols-outlined w-color">
              collections
            </span>
            Gallery Belajar
          </li>
        </Link>

        <li onClick={toggleDropdownCta}>
          <div
            className={`parent-menu-jumbotron ${
              activeMenu === "cta" ? "active" : ""
            }`}
            onClick={() => handleMenuClick("cta")}>
            <span className="material-symbols-outlined w-color">forum</span>
            CTA
            <span className="dropdown-icon">
              {isDropdownOpenCta ? "-" : "+"}
            </span>
          </div>
          <ul className={`dropdown ${isDropdownOpenCta ? "show" : ""}`}>
            <Link
              to={"/cta-footer"}
              className="list-jumbotron"
              onClick={() => handleMenuClick("footercta")}>
              • Footer CTA
            </Link>
            <Link
              to={"/float-cta"}
              className="list-jumbotron"
              onClick={() => handleMenuClick("floatcta")}>
              • Float CTA
            </Link>
            <Link
              to={"/box-cta"}
              className="list-jumbotron"
              onClick={() => handleMenuClick("boxcta")}>
              • Box CTA
            </Link>
          </ul>
        </li>
      </ul>
    </div>
  );
};

export default SidebarNav;
