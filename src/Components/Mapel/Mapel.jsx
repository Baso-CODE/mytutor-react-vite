import { useEffect, useState } from "react";
import { IoCheckmarkSharp } from "react-icons/io5";

import { getDataListMapel } from "../../Request/Mapel/getDataListMapel.request";
import { getDataMapel } from "../../Request/Mapel/getDataMapel.request";

import RotatingCTA from "../RotatingCTA/RotatingCTA";
import "./Mapel.css";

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
// MAPEL COMPONENT
// ==========================================

const Mapel = ({ wilayah = "" }) => {
  const [dataMapel, setDataMapel] = useState(null);
  const [dataListMapel, setDataListMapel] = useState([]);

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
      title: `Pilihan Mata Pelajaran Les Privat di ${regionName}`,
      description: `Temukan berbagai pilihan mata pelajaran Alfa Privat untuk menunjang kebutuhan belajar siswa di ${regionName}, mulai dari pemahaman materi sekolah hingga persiapan ujian.`,
      ctaTitle: `Mulai Les Privat di ${regionName}`,
      ctaDescription: `Bantu putra-putri Anda memahami mata pelajaran yang sulit melalui program belajar yang sesuai dengan kebutuhannya.`,
    },
    {
      title: `Mata Pelajaran yang Tersedia untuk Siswa di ${regionName}`,
      description: `Alfa Privat menyediakan berbagai pilihan mata pelajaran yang dapat disesuaikan dengan jenjang pendidikan, kemampuan akademik, dan kebutuhan pembelajaran siswa di ${regionName}.`,
      ctaTitle: `Temukan Program Belajar di ${regionName}`,
      ctaDescription: `Konsultasikan kebutuhan akademik anak dan pilih mata pelajaran yang ingin dipelajari bersama Alfa Privat.`,
    },
    {
      title: `Program Les Privat Berbagai Mata Pelajaran di ${regionName}`,
      description: `Dukung proses belajar siswa di ${regionName} melalui pilihan mata pelajaran yang membantu memperkuat pemahaman konsep, mengatasi kesulitan belajar, dan mempersiapkan ujian sekolah.`,
      ctaTitle: `Siap Belajar Bersama Alfa Privat?`,
      ctaDescription: `Temukan pilihan program les privat untuk putra-putri Anda di ${regionName} sesuai kebutuhan belajarnya.`,
    },
    {
      title: `Bimbingan Mata Pelajaran untuk Siswa di ${regionName}`,
      description: `Setiap siswa memiliki tantangan akademik yang berbeda. Kenali pilihan mata pelajaran Alfa Privat untuk membantu siswa di ${regionName} menentukan fokus pembelajaran yang tepat.`,
      ctaTitle: `Konsultasikan Kebutuhan Belajar Anak`,
      ctaDescription: `Cari tahu pilihan pendampingan belajar Alfa Privat yang sesuai untuk putra-putri Anda di ${regionName}.`,
    },
    {
      title: `Les Privat Mata Pelajaran Sekolah di ${regionName}`,
      description: `Pilihan mata pelajaran Alfa Privat membantu orang tua di ${regionName} merencanakan pendampingan belajar anak berdasarkan materi sekolah, jenjang pendidikan, dan target akademiknya.`,
      ctaTitle: `Wujudkan Target Belajar Anak di ${regionName}`,
      ctaDescription: `Pilih mata pelajaran yang dibutuhkan dan konsultasikan program pembelajaran bersama tim Alfa Privat.`,
    },
  ];

  // ========================================
  // SELECT CONTENT BASED ON REGION
  // ========================================

  const selectedContent = hasRegion
    ? contentVariations[
        getRegionSeed(`${regionName}-mapel`) % contentVariations.length
      ]
    : {
        title: dataMapel?.title || "Mata Pelajaran",
        description: dataMapel?.subTitle || "",
        ctaTitle: "TUNGGU APALAGI",
        ctaDescription: "Bantu Maksimalkan Belajar Putra-Putri Anda",
      };

  // ========================================
  // FETCH API DATA
  // ========================================

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        const [result, resultList] = await Promise.all([
          getDataMapel(),
          getDataListMapel(),
        ]);

        if (!isMounted) return;

        setDataMapel(result?.data?.[0] ?? null);

        setDataListMapel(
          Array.isArray(resultList?.data) ? resultList.data : [],
        );
      } catch (error) {
        console.error("Gagal mengambil data mata pelajaran:", error);
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, []);

  // ========================================
  // RENDER
  // ========================================

  return (
    <section
      className="container-mapel"
      aria-label={
        hasRegion
          ? `Pilihan mata pelajaran les privat di ${regionName}`
          : "Pilihan mata pelajaran Alfa Privat"
      }>
      {/* DYNAMIC REGIONAL HEADER */}
      <div className="mytutor-mapel-heading">
        <h2 className="title-mapel">{selectedContent.title}</h2>

        {selectedContent.description && (
          <p className="child-title-mapel">{selectedContent.description}</p>
        )}
      </div>

      {/* LIST MATA PELAJARAN */}
      <div className="parent-list-mapel">
        <ul className="child-list-mapel">
          {dataListMapel.map((list, index) => (
            <li className="btn-mapel" key={list?.id ?? index}>
              {/* BLUE LIQUID GLASS CHECKLIST */}
              <span className="mytutor-mapel-check-glass" aria-hidden="true">
                <span className="mytutor-mapel-check-reflection" />

                <IoCheckmarkSharp className="check-icon" />
              </span>

              {/* SUBJECT NAME */}
              <span className="mytutor-mapel-text">{list?.title}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* LIQUID GLASS CTA */}
      <div className="box-cta-mapel">
        {/* GLASS REFLECTION */}
        <span className="mytutor-mapel-cta-reflection" aria-hidden="true" />

        {/* TOP LIGHT EDGE */}
        <span className="mytutor-mapel-cta-edge" aria-hidden="true" />

        <div className="mytutor-mapel-cta-content">
          {/* DYNAMIC CTA HEADING */}
          <h3 className="title-cta-mapel">{selectedContent.ctaTitle}</h3>

          {/* DYNAMIC CTA DESCRIPTION */}
          <p className="child-title-cta-mapel">
            {selectedContent.ctaDescription}
          </p>

          {/* CUSTOMER SERVICE ROTATION */}
          <RotatingCTA className="btn-cta-mapel">
            <span>Daftar Sekarang!</span>
          </RotatingCTA>
        </div>
      </div>
    </section>
  );
};

export default Mapel;
