import { useEffect, useState } from "react";
import { FiX, FiZoomIn } from "react-icons/fi";
import "./TestimoniOrtuSiswa.css";

const testimonialDummyData = [
  {
    id: 1,
    studentName: "Joy Emeraldia Saka",
    parentName: "Bu Esti",
    grade: "Calistung",
    image: "/images/testimoni-siswa/Bu-Esti.webp",
    alt: "Testimoni siswa Alfa Privat Joy Emeraldia Saka",
  },
  {
    id: 2,
    studentName: "Febya",
    parentName: "Bu Lydia",
    grade: "Calistung",
    image: "/images/testimoni-siswa/Bu-Lydia.webp",
    alt: "Testimoni siswa Alfa Privat Febya",
  },
  {
    id: 3,
    studentName: "Nathanel Ardyan Kusumo",
    parentName: "Bu Niken",
    grade: "7 SMP",
    image: "/images/testimoni-siswa/Bu-Niken.webp",
    alt: "Testimoni siswa Alfa Privat Nathanel Ardyan Kusumo",
  },
  {
    id: 4,
    studentName: "Adela N A",
    parentName: "Bu Nuri",
    grade: "6 SD",
    image: "/images/testimoni-siswa/Bu-Nuri.webp",
    alt: "Testimoni siswa Alfa Privat Adela N A",
  },
  {
    id: 5,
    studentName: "Zivana Medina Muktiono",
    parentName: "Bu Paini",
    grade: "10 SMA",
    image: "/images/testimoni-siswa/Bu-Paini.webp",
    alt: "Testimoni siswa Alfa Privat Zivana Medina Muktiono",
  },
  {
    id: 6,
    studentName: "Fiza",
    parentName: "Bu Vina",
    grade: "Calistung",
    image: "/images/testimoni-siswa/Bu-Vina.webp",
    alt: "Testimoni siswa Alfa Privat Fiza",
  },
  {
    id: 7,
    studentName: "Mellynda Aisyah Maharani",
    parentName: "Bu Diani Amiruddin",
    grade: "11 SMA",
    image: "/images/testimoni-siswa/Bu-Diani-Amirudin.webp",
    alt: "Testimoni siswa Alfa Privat Mellynda Aisyah Maharani",
  },
  {
    id: 8,
    studentName: "Ahmad Fatihal Rahman",
    parentName: "Bu Sulis",
    grade: "11 SMA",
    image: "/images/testimoni-siswa/Bu-Sulis.webp",
    alt: "Testimoni siswa Alfa Privat Ahmad Fatihal Rahman",
  },
  {
    id: 9,
    studentName: "Avraham Philip L",
    parentName: "Pak Philip",
    grade: "7 SMP",
    image: "/images/testimoni-siswa/Pak-Philip.webp",
    alt: "Testimoni siswa Alfa Privat Avraham Philip L",
  },
];

export default function TestimoniOrtuSiswa() {
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    if (!selectedItem) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedItem(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedItem]);

  return (
    <>
      <section id="testimoni" className="testimoni-section">
        <div className="testimoni-container">
          <div className="testimoni-header">
            <h2 className="testimoni-title">Apa yang Mereka Rasakan?</h2>

            <p className="testimoni-subtitle">
              Cerita dan pengalaman siswa bersama Alfa Privat dalam meningkatkan
              pemahaman, prestasi, dan kepercayaan diri dalam belajar.
            </p>
          </div>

          <div className="testimoni-grid">
            {testimonialDummyData.map((item) => (
              <button
                key={item.id}
                type="button"
                className="testimoni-card"
                onClick={() => setSelectedItem(item)}
                aria-label={`Lihat testimoni ${item.studentName}`}>
                <div className="testimoni-image-wrapper">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="testimoni-image"
                  />

                  <div className="testimoni-overlay">
                    <div className="testimoni-zoom">
                      <FiZoomIn size={20} />
                    </div>
                  </div>
                </div>

                <div className="testimoni-info">
                  <p className="testimoni-student-name">{item.studentName}</p>

                  <div className="testimoni-meta">
                    <span className="testimoni-parent-name">
                      {item.parentName}
                    </span>

                    <span className="testimoni-grade">{item.grade}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {selectedItem && (
        <div
          className="testimoni-lightbox"
          onClick={() => setSelectedItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Testimoni ${selectedItem.studentName}`}>
          <button
            type="button"
            className="testimoni-lightbox-close"
            aria-label="Tutup testimoni"
            onClick={() => setSelectedItem(null)}>
            <FiX size={22} />
          </button>

          <div
            className="testimoni-lightbox-content"
            onClick={(event) => event.stopPropagation()}>
            <img
              src={selectedItem.image}
              alt={selectedItem.alt}
              className="testimoni-lightbox-image"
            />
          </div>
        </div>
      )}
    </>
  );
}
