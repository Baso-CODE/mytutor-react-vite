import { useEffect, useState } from "react";

import logoUniv from "../../assets/univ/logo_univ.webp";
import { getDataSistemBelajar } from "../../Request/SistemBelajar/getDataSistemBelajar.request";

import "./SistemBelajar.css";

// ==========================================
// DETERMINISTIC CONTENT VARIATION
// ==========================================

const getRegionSeed = (region) => {
  return Array.from(region.toLowerCase()).reduce(
    (hash, char) => (Math.imul(31, hash) + char.charCodeAt(0)) >>> 0,
    0,
  );
};

// ==========================================
// SISTEM BELAJAR COMPONENT
// ==========================================

const SistemBelajar = ({ wilayah = "" }) => {
  const [sistemBelajarData, setSistemBelajarData] = useState([]);

  // ========================================
  // NORMALIZE REGION
  // ========================================

  const regionName = typeof wilayah === "string" ? wilayah.trim() : "";

  const hasRegion = regionName.length > 0;

  // ========================================
  // DYNAMIC REGIONAL SEO CONTENT
  // ========================================

  const contentVariations = [
    {
      title: `Sistem Belajar Les Privat di ${regionName}`,
      description: `Kenali pilihan sistem pembelajaran Alfa Privat untuk membantu siswa di ${regionName} menentukan metode belajar yang sesuai dengan kebutuhan, kenyamanan, dan target akademiknya.`,
      universityTitle: `Tim Pengajar Alfa Privat untuk Siswa di ${regionName}`,
    },
    {
      title: `Pilihan Metode Pembelajaran di ${regionName}`,
      description: `Setiap siswa memiliki karakter dan kebutuhan belajar yang berbeda. Alfa Privat menyediakan pilihan sistem pembelajaran yang dapat dipertimbangkan oleh orang tua dan siswa di ${regionName}.`,
      universityTitle: "Pengajar dari Berbagai Universitas",
    },
    {
      title: `Sistem Pembelajaran Alfa Privat di ${regionName}`,
      description: `Dukung perjalanan akademik putra-putri Anda di ${regionName} dengan memilih sistem belajar yang sesuai dengan jenjang pendidikan, aktivitas sehari-hari, dan kebutuhan pembelajarannya.`,
      universityTitle: `Kenali Latar Belakang Pengajar Alfa Privat untuk Program di ${regionName}`,
    },
    {
      title: `Temukan Sistem Belajar yang Tepat di ${regionName}`,
      description: `Bagi siswa dan orang tua di ${regionName}, memilih sistem pembelajaran yang sesuai merupakan bagian penting dalam merencanakan pendampingan akademik yang nyaman dan terarah.`,
      universityTitle: "Tim Pengajar dengan Beragam Latar Belakang Pendidikan",
    },
    {
      title: `Metode Les Privat untuk Siswa di ${regionName}`,
      description: `Alfa Privat menghadirkan pilihan sistem belajar untuk membantu siswa di ${regionName} menyesuaikan proses pembelajaran dengan kebutuhan akademik dan tujuan belajar masing-masing.`,
      universityTitle: `Profil Pendidikan Tim Pengajar untuk Siswa di ${regionName}`,
    },
  ];

  // ========================================
  // SELECT CONTENT BASED ON REGION
  // ========================================

  const selectedContent = hasRegion
    ? contentVariations[
        getRegionSeed(`${regionName}-sistem-belajar`) % contentVariations.length
      ]
    : {
        title: "SISTEM BELAJAR",
        description: "BERSAMA ALFA PRIVAT",
        universityTitle: "Pengajar dari Berbagai Universitas Terbaik",
      };

  // ========================================
  // FETCH API DATA
  // ========================================

  useEffect(() => {
    let isMounted = true;

    const fetchSistemBelajar = async () => {
      try {
        const result = await getDataSistemBelajar();

        if (!isMounted) return;

        setSistemBelajarData(Array.isArray(result?.data) ? result.data : []);
      } catch (error) {
        console.error("Gagal mengambil data sistem belajar:", error);
      }
    };

    fetchSistemBelajar();

    return () => {
      isMounted = false;
    };
  }, []);

  // ========================================
  // DYNAMIC IMAGE ALT
  // ========================================

  const getLearningImageAlt = (categoryName) => {
    const category = categoryName || "Sistem pembelajaran";

    return hasRegion
      ? `Ilustrasi ${category} Alfa Privat untuk siswa di ${regionName}`
      : `Ilustrasi ${category} bersama Alfa Privat`;
  };

  // ========================================
  // RENDER
  // ========================================

  return (
    <section className="container-sistem-belajar">
      <div className="parent-box-sistem-belajar">
        {/* DYNAMIC REGIONAL HEADER */}
        <div className="mytutor-sistem-belajar-heading">
          <h2 className="title-sistem-belajar">{selectedContent.title}</h2>

          <p className="child-title-sistem-belajar">
            {selectedContent.description}
          </p>
        </div>

        {/* LEARNING SYSTEM CARDS */}
        <div className="box-sistem-belajar">
          {sistemBelajarData.map((item, index) => {
            const categoryName = item?.category?.name || "Sistem Belajar";

            return (
              <div className="child-box-sistem-belajar" key={item?.id ?? index}>
                {item?.url_image && (
                  <img
                    loading="lazy"
                    decoding="async"
                    src={item.url_image}
                    alt={getLearningImageAlt(categoryName)}
                    className="img-sistem-belajar"
                  />
                )}

                <h3 className="sub-title-sistem-belajar">{categoryName}</h3>
              </div>
            );
          })}
        </div>
      </div>

      {/* UNIVERSITY LOGOS */}
      <div className="parent-logo-univ">
        <h3 className="title-logo-univ">{selectedContent.universityTitle}</h3>

        <img
          loading="lazy"
          decoding="async"
          src={logoUniv}
          alt="Kumpulan logo universitas asal pengajar Alfa Privat"
          className="logo-univ"
        />
      </div>
    </section>
  );
};

export default SistemBelajar;
