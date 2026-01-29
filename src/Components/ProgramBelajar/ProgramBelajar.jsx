import React from "react";
import "./ProgramBelajar.css";

const programData = [
  {
    id: 1,
    image: "/images/program/tk-paud.png",
    alt: "Les Privat TK/PAUD",
  },
  {
    id: 2,
    image: "/images/program/sd.png",
    alt: "Les Privat SD",
  },
  {
    id: 3,
    image: "/images/program/smp.png",
    alt: "Les Privat SMP",
  },
  {
    id: 4,
    image: "/images/program/sma.png",
    alt: "Les Privat SMA",
    link: "/les-privat-sma",
  },
  {
    id: 5,
    image: "/images/program/sekolah-internasional.png",
    alt: "Les Privat Sekolah Internasional",
  },
  {
    id: 6,
    image: "/images/program/ptn.png",
    alt: "Les Privat Masuk PTN",
  },
  {
    id: 7,
    image: "/images/program/mahasiswa.png",
    alt: "Les Privat Mahasiswa",
  },
  {
    id: 8,
    image: "/images/program/kedinasan.png",
    alt: "Les Privat Masuk Sekolah Kedinasan",
  },
  {
    id: 9,
    image: "/images/program/bahasa-asing.png",
    alt: "Les Privat Bahasa Asing",
  },
];

const ProgramBelajar = () => {
  return (
    <section className="program-belajar-section">
      <div className="container-program">
        <h2 className="program-title">
          Program Belajar Terlengkap Bersama Alfa Privat
        </h2>
        <div className="program-grid">
          {programData.map((program) => (
            <div key={program.id} className="program-card">
              <img
                loading="lazy"
                src={program.image}
                alt={program.alt}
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
