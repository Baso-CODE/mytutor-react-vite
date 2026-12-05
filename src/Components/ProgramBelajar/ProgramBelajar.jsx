import "./ProgramBelajar.css";

// ==========================================
// PROGRAM DATA
// ==========================================

const programData = [
  {
    id: 1,
    image: "/images/program/tk-paud.webp",
    alt: "Les Privat TK/PAUD",
  },
  {
    id: 2,
    image: "/images/program/sd.webp",
    alt: "Les Privat SD",
  },
  {
    id: 3,
    image: "/images/program/smp.webp",
    alt: "Les Privat SMP",
  },
  {
    id: 4,
    image: "/images/program/sma.webp",
    alt: "Les Privat SMA",
    link: "/les-privat-sma",
  },
  {
    id: 5,
    image: "/images/program/sekolah-internasional.webp",
    alt: "Les Privat Sekolah Internasional",
  },
  {
    id: 6,
    image: "/images/program/ptn.webp",
    alt: "Les Privat Masuk PTN",
  },
  {
    id: 7,
    image: "/images/program/mahasiswa.webp",
    alt: "Les Privat Mahasiswa",
  },
  {
    id: 8,
    image: "/images/program/kedinasan.webp",
    alt: "Les Privat Masuk Sekolah Kedinasan",
  },
  {
    id: 9,
    image: "/images/program/bahasa-asing.webp",
    alt: "Les Privat Bahasa Asing",
  },
];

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
// PROGRAM BELAJAR COMPONENT
// ==========================================

const ProgramBelajar = ({ wilayah = "" }) => {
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
      title: `Pilihan Program Les Privat di ${regionName}`,
      description: `Temukan berbagai program belajar Alfa Privat untuk siswa di ${regionName}, mulai dari jenjang TK/PAUD, SD, SMP, SMA, hingga persiapan masuk perguruan tinggi dan sekolah kedinasan.`,
    },
    {
      title: `Program Belajar Alfa Privat untuk Siswa di ${regionName}`,
      description: `Setiap jenjang pendidikan memiliki kebutuhan belajar yang berbeda. Kenali pilihan program Alfa Privat untuk mendukung perjalanan akademik siswa di ${regionName} sesuai tujuan pembelajarannya.`,
    },
    {
      title: `Program Les Privat Berbagai Jenjang di ${regionName}`,
      description: `Alfa Privat menyediakan pilihan program pembelajaran mulai dari pendidikan usia dini, pendampingan materi sekolah, persiapan seleksi pendidikan tinggi, hingga pengembangan kemampuan bahasa asing untuk siswa di ${regionName}.`,
    },
    {
      title: `Temukan Program Belajar yang Tepat di ${regionName}`,
      description: `Bagi orang tua dan siswa di ${regionName}, memilih program les privat yang sesuai merupakan langkah penting dalam merencanakan kebutuhan akademik. Jelajahi berbagai pilihan program belajar bersama Alfa Privat.`,
    },
    {
      title: `Pilihan Bimbingan Belajar untuk Berbagai Jenjang di ${regionName}`,
      description: `Kenali program pendampingan belajar Alfa Privat bagi siswa di ${regionName}, baik untuk memahami materi sekolah, mempersiapkan ujian masuk perguruan tinggi, maupun meningkatkan kemampuan bahasa asing.`,
    },
  ];

  // ========================================
  // SELECT CONTENT BASED ON REGION
  // ========================================

  const selectedContent = hasRegion
    ? contentVariations[
        getRegionSeed(`${regionName}-program-belajar`) %
          contentVariations.length
      ]
    : {
        title: "Program Belajar Terlengkap Bersama Alfa Privat",
        description: "",
      };

  // ========================================
  // DYNAMIC IMAGE ALT
  // ========================================

  const getProgramImageAlt = (program) => {
    if (!hasRegion) {
      return program.alt;
    }

    return `Informasi program ${program.alt} Alfa Privat untuk siswa di ${regionName}`;
  };

  // ========================================
  // RENDER
  // ========================================

  return (
    <section className="program-belajar-section">
      <div className="container-program">
        {/* DYNAMIC REGIONAL HEADER */}
        <div className="program-belajar-heading">
          <h2 className="program-title">{selectedContent.title}</h2>

          {selectedContent.description && (
            <p className="program-belajar-description">
              {selectedContent.description}
            </p>
          )}
        </div>

        {/* PROGRAM GRID */}
        <div className="program-grid">
          {programData.map((program) => (
            <div key={program.id} className="program-card">
              <img
                loading="lazy"
                decoding="async"
                src={program.image}
                alt={getProgramImageAlt(program)}
                className="program-image"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramBelajar;
