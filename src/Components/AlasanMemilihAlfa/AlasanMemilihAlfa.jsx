import { useEffect, useState } from "react";
import iconCheck from "../../assets/icon_check.webp";

import { getDataAlasanMemilihAlfa } from "../../Request/AlasanMemilihAlfa/getDataAlsanMemilihAlfa.request";
import { getDataListAlsanMemilihAlfa } from "../../Request/AlasanMemilihAlfa/getDataListAlasanMemilihAlfa.request";

import "./AlasanMemilihAlfa.css";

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
// COMPONENT
// ==========================================

const AlasanMemilihAlfa = ({ wilayah = "" }) => {
  const [alasanMemilihAlfaData, setAlasanMemilihData] = useState(null);

  const [listAlasanMemilihAlfaData, setListAlasanMemilihData] = useState([]);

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
      title: `Mengapa Memilih Les Privat Alfa Privat di ${regionName}?`,
      description: `Setiap siswa di ${regionName} memiliki kebutuhan dan cara belajar yang berbeda. Alfa Privat hadir untuk membantu siswa mendapatkan pendampingan belajar yang sesuai dengan kebutuhan akademik dan target pembelajarannya.`,
    },
    {
      title: `Keunggulan Program Les Privat di ${regionName}`,
      description: `Mencari pendamping belajar untuk anak di ${regionName} bukan hanya tentang memilih tutor, tetapi juga mempertimbangkan kualitas pengajaran, kenyamanan belajar, dan kesesuaian program dengan kebutuhan siswa.`,
    },
    {
      title: `Alasan Memilih Alfa Privat untuk Siswa di ${regionName}`,
      description: `Alfa Privat membantu orang tua di ${regionName} dalam menentukan program les privat yang sesuai dengan jenjang pendidikan, kebutuhan akademik, serta tujuan belajar anak.`,
    },
    {
      title: `Apa yang Membuat Les Privat Alfa Privat Tepat untuk Siswa di ${regionName}?`,
      description: `Bagi siswa di ${regionName}, pendampingan belajar yang tepat dapat membantu meningkatkan pemahaman materi dan membangun kepercayaan diri. Berikut keunggulan program pembelajaran bersama Alfa Privat.`,
    },
    {
      title: `Pilihan Pendampingan Belajar Siswa di ${regionName}`,
      description: `Dalam memilih layanan les privat di ${regionName}, orang tua perlu mempertimbangkan pendekatan pembelajaran yang sesuai dengan karakter dan kemampuan siswa. Kenali keunggulan Alfa Privat sebelum menentukan program belajar anak.`,
    },
  ];

  const selectedContent = hasRegion
    ? contentVariations[getRegionSeed(regionName) % contentVariations.length]
    : {
        title: alasanMemilihAlfaData?.title || "Mengapa Memilih Alfa Privat?",
        description: "",
      };

  // ========================================
  // FETCH API DATA
  // ========================================

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        const [headerResult, listResult] = await Promise.all([
          getDataAlasanMemilihAlfa(),
          getDataListAlsanMemilihAlfa(),
        ]);

        if (!isMounted) return;

        const header = Array.isArray(headerResult?.data)
          ? headerResult.data[0]
          : null;

        const items = Array.isArray(listResult?.data) ? listResult.data : [];

        setAlasanMemilihData(header);
        setListAlasanMemilihData(items);
      } catch (error) {
        console.error(
          "Gagal mengambil data alasan memilih Alfa Privat:",
          error,
        );
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, []);

  // ========================================
  // IMAGE ALT
  // ========================================

  const imageAlt = hasRegion
    ? `Ilustrasi program les privat Alfa Privat untuk siswa di ${regionName}`
    : alasanMemilihAlfaData?.title ||
      "Ilustrasi program les privat Alfa Privat";

  // ========================================
  // RENDER
  // ========================================

  return (
    <section className="container-alasan-alfa">
      {/* ILLUSTRATION */}
      {alasanMemilihAlfaData?.url_image && (
        <img
          loading="lazy"
          decoding="async"
          src={alasanMemilihAlfaData.url_image}
          alt={imageAlt}
          className="model-alasan-alfa"
        />
      )}

      {/* CONTENT */}
      <div className="text-alasan-alfa">
        {/* DYNAMIC HEADING */}
        <h2 className="title-alasan-alfa">{selectedContent.title}</h2>

        {/* DYNAMIC REGIONAL DESCRIPTION */}
        {selectedContent.description && (
          <p className="description-alasan-alfa">
            {selectedContent.description}
          </p>
        )}

        {/* BENEFIT LIST */}
        <ul className="parent-list-alasan-alfa">
          {listAlasanMemilihAlfaData.map((list, index) => (
            <li className="list-alasan-alfa" key={list?.id ?? index}>
              <img
                loading="lazy"
                decoding="async"
                src={iconCheck}
                className="icon-list-alasan-alfa"
                alt=""
                aria-hidden="true"
              />

              <span>{list?.title}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default AlasanMemilihAlfa;
