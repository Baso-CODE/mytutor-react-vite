import { useEffect, useId, useRef, useState } from "react";

import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";

import { getDataTutorRequest } from "../../Request/Tutor/getDataTutor.request";
import Loading from "../Loading/Loading";

import "./Tutor.css";

// ==========================================
// BEST TEACHER OF THE MONTH — DATA
// Nama dan lokasi file sama dengan website Alfa sebelumnya.
// ==========================================

const bestTeachers = [
  {
    month: "November 2026",
    image:
      "/images/best-teacher/BestTeacheroftheMonthNovember2026)-AlfaPrivat.webp",
  },
  {
    month: "Oktober 2026",
    image:
      "/images/best-teacher/BestTeacheroftheMonth(Oktober 2026)-AlfaPrivat.webp",
  },
  {
    month: "September 2026",
    image:
      "/images/best-teacher/BestTeacheroftheMonth(September 2026)-AlfaPrivat.webp",
  },
  {
    month: "Agustus 2026",
    image:
      "/images/best-teacher/BestTeacheroftheMonth(Agustus 2026)-AlfaPrivat.webp",
  },
  {
    month: "Juli 2026",
    image:
      "/images/best-teacher/BestTeacheroftheMonth(Juli 2026)-AlfaPrivat.webp",
  },
  {
    month: "Juni 2026",
    image:
      "/images/best-teacher/BestTeacheroftheMonth(Juni 2026)-AlfaPrivat.webp",
  },
  {
    month: "Mei 2026",
    image:
      "/images/best-teacher/BestTeacheroftheMonth(Mei 2026)-AlfaPrivat.webp",
  },
  {
    month: "April 2026",
    image:
      "/images/best-teacher/BestTeacheroftheMonth(April 2026)-AlfaPrivat.webp",
  },
  {
    month: "Maret 2026",
    image:
      "/images/best-teacher/BestTeacheroftheMonth(Maret 2026)-AlfaPrivat.webp",
  },
];

const getAwardAlt = (month) =>
  `Poster penghargaan Best Teacher of the Month Alfa Privat periode ${month}`;

// ==========================================
// BEST TEACHER OF THE MONTH — SWIPER & POPUP
// ==========================================

const BestTeacherAwards = ({ wilayah = "" }) => {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const dialogRef = useRef(null);
  const swiperRef = useRef(null);
  const titleId = useId();

  const isOpen = selectedIndex !== null;
  const selected = isOpen ? bestTeachers[selectedIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const openAward = (index) => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;

    swiperRef.current?.autoplay?.stop();
    setSelectedIndex(index);
    dialog.showModal();
  };

  const closeAward = () => {
    dialogRef.current?.close();
  };

  const handleClose = () => {
    setSelectedIndex(null);
    const swiper = swiperRef.current;

    if (
      swiper &&
      !swiper.destroyed &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      swiper.autoplay?.start();
    }
  };

  const moveAward = (direction) => {
    setSelectedIndex((current) =>
      current === null
        ? null
        : (current + direction + bestTeachers.length) % bestTeachers.length,
    );
  };

  return (
    <section
      className="mytutor-best-teacher"
      aria-label="Best Teacher of the Month Alfa Privat">
      <div className="mytutor-best-teacher-heading">
        <h3>Best Teacher of the Month</h3>
        <p>
          Apresiasi untuk dedikasi para pengajar Alfa Privat.
          {wilayah
            ? ` Kenali tim pengajar kami untuk kebutuhan les privat di ${wilayah}.`
            : ""}
        </p>
      </div>

      <Swiper
        onSwiper={(swiper) => {
          swiperRef.current = swiper;

          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            swiper.autoplay?.stop();
          }
        }}
        modules={[Autoplay, Pagination]}
        className="mytutor-best-teacher-swiper"
        slidesPerView={1}
        spaceBetween={14}
        grabCursor
        speed={600}
        loop={bestTeachers.length > 4}
        watchOverflow
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        pagination={{ clickable: true, dynamicBullets: true }}
        breakpoints={{
          480: { slidesPerView: 2, spaceBetween: 14 },
          768: { slidesPerView: 2, spaceBetween: 18 },
          1024: { slidesPerView: 3, spaceBetween: 20 },
          1280: { slidesPerView: 4, spaceBetween: 24 },
        }}>
        {bestTeachers.map((award, index) => (
          <SwiperSlide key={award.image}>
            <button
              type="button"
              className="mytutor-best-teacher-card"
              aria-haspopup="dialog"
              aria-label={`Perbesar poster Best Teacher ${award.month}`}
              onClick={() => openAward(index)}>
              <span
                className="mytutor-best-teacher-reflection"
                aria-hidden="true"
              />

              <div className="mytutor-best-teacher-image-frame">
                <img
                  src={award.image}
                  alt={getAwardAlt(award.month)}
                  width={800}
                  height={1000}
                  loading="lazy"
                  decoding="async"
                  className="mytutor-best-teacher-image"
                />
              </div>

              <div className="mytutor-best-teacher-card-footer">
                <span className="mytutor-best-teacher-month">
                  {award.month}
                </span>

                <span className="mytutor-best-teacher-detail">
                  Lihat detail <span aria-hidden="true">↗</span>
                </span>
              </div>
            </button>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Native dialog: tidak terpotong oleh overflow Swiper. */}
      <dialog
        ref={dialogRef}
        className="mytutor-best-teacher-dialog"
        aria-labelledby={titleId}
        onClose={handleClose}
        onPointerDown={(event) => {
          if (event.target === event.currentTarget) closeAward();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            moveAward(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}>
        <div className="mytutor-best-teacher-dialog-panel">
          <span
            className="mytutor-best-teacher-reflection"
            aria-hidden="true"
          />

          <div className="mytutor-best-teacher-dialog-header">
            <div>
              <h4 id={titleId}>Best Teacher of the Month</h4>
              <p aria-live="polite">{selected?.month ?? ""}</p>
            </div>

            <button
              type="button"
              className="mytutor-best-teacher-control mytutor-best-teacher-close"
              aria-label="Tutup popup"
              onClick={closeAward}>
              <span aria-hidden="true">×</span>
            </button>
          </div>

          {selected && (
            <div className="mytutor-best-teacher-preview">
              <img
                key={selected.image}
                src={selected.image}
                alt={getAwardAlt(selected.month)}
                width={800}
                height={1000}
                decoding="async"
                className="mytutor-best-teacher-preview-image"
              />
            </div>
          )}

          <div className="mytutor-best-teacher-dialog-navigation">
            <button
              type="button"
              className="mytutor-best-teacher-control"
              aria-label="Poster sebelumnya"
              onClick={() => moveAward(-1)}>
              <span aria-hidden="true">←</span>
              <span className="mytutor-best-teacher-nav-label">Sebelumnya</span>
            </button>

            <span className="mytutor-best-teacher-counter" aria-live="polite">
              {selectedIndex === null ? 0 : selectedIndex + 1} /{" "}
              {bestTeachers.length}
            </span>

            <button
              type="button"
              className="mytutor-best-teacher-control"
              aria-label="Poster selanjutnya"
              onClick={() => moveAward(1)}>
              <span className="mytutor-best-teacher-nav-label">
                Selanjutnya
              </span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </dialog>
    </section>
  );
};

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
// TUTOR COMPONENT
// ==========================================

const Tutor = ({ wilayah = "" }) => {
  const [dataTutor, setDataTutor] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const regionName = typeof wilayah === "string" ? wilayah.trim() : "";
  const hasRegion = regionName.length > 0;

  // DYNAMIC SEO CONTENT
  const contentVariations = [
    {
      title: `Tutor Les Privat ${regionName}`,
      subtitle: `Kenali tutor berpengalaman Alfa Privat untuk mendukung kebutuhan belajar siswa di ${regionName}.`,
    },
    {
      title: `Master Teacher Les Privat ${regionName}`,
      subtitle: `Temukan profil tutor Alfa Privat untuk membantu persiapan akademik dan pengembangan kemampuan belajar siswa di ${regionName}.`,
    },
    {
      title: `Guru Les Privat ${regionName}`,
      subtitle: `Kenali latar belakang pendidikan dan kompetensi tutor Alfa Privat untuk kebutuhan pembelajaran siswa di ${regionName}.`,
    },
    {
      title: `Tutor Berpengalaman untuk Siswa ${regionName}`,
      subtitle: `Alfa Privat menghadirkan pilihan tutor dengan berbagai latar belakang pendidikan untuk menunjang kebutuhan belajar di ${regionName}.`,
    },
    {
      title: `Profil Tutor Alfa Privat ${regionName}`,
      subtitle: `Kenali tim pengajar Alfa Privat sebagai referensi dalam memilih program les privat yang sesuai dengan kebutuhan siswa di ${regionName}.`,
    },
  ];

  const selectedContent = hasRegion
    ? contentVariations[getRegionSeed(regionName) % contentVariations.length]
    : {
        title: "MASTER TEACHER",
        subtitle: "BERPENGALAMAN",
      };

  // FETCH TUTOR DATA
  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        const result = await getDataTutorRequest();

        if (isMounted) {
          setDataTutor(Array.isArray(result?.data) ? result.data : []);
        }
      } catch (error) {
        console.error("Gagal mengambil data tutor:", error);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, []);

  // DYNAMIC IMAGE ALT
  const getTutorImageAlt = (tutor) => {
    const tutorName = tutor?.nama || "Tutor Alfa Privat";

    const education = [tutor?.jurusan, tutor?.universitas]
      .filter(Boolean)
      .join(", ");

    return [
      `Foto ${tutorName}`,
      education,
      hasRegion
        ? `profil tutor pada halaman les privat ${regionName}`
        : "profil tutor Alfa Privat",
    ]
      .filter(Boolean)
      .join(" - ");
  };

  if (isLoading) {
    return <Loading />;
  }

  return (
    <section
      className="mytutor-teacher-section"
      aria-label={
        hasRegion
          ? `Profil tutor les privat ${regionName}`
          : "Profil Master Teacher Alfa Privat"
      }>
      {/* MASTER TEACHER — EXISTING */}
      <div className="mytutor-teacher-heading">
        <h2 className="title-tutor">{selectedContent.title}</h2>
        <p className="child-title-tutor">{selectedContent.subtitle}</p>
      </div>

      <div className="container-tutor">
        {dataTutor.length > 0 ? (
          <Swiper
            modules={[Autoplay, Pagination]}
            className="mytutor-teacher-swiper"
            slidesPerView={1}
            spaceBetween={16}
            grabCursor={true}
            speed={650}
            loop={dataTutor.length > 3}
            watchOverflow={true}
            autoplay={
              dataTutor.length > 1
                ? {
                    delay: 2800,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }
                : false
            }
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 18,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 24,
              },
            }}>
            {dataTutor.map((tutor, index) => {
              const tutorName = tutor?.nama || "Tutor Alfa Privat";

              const grades = Array.isArray(tutor?.Grades)
                ? tutor.Grades.map((grade) => grade?.title)
                    .filter(Boolean)
                    .join(", ")
                : "";

              const rating = Number(tutor?.rating);

              const hasValidRating =
                tutor?.rating !== null &&
                tutor?.rating !== undefined &&
                tutor?.rating !== "" &&
                Number.isFinite(rating) &&
                rating > 0 &&
                rating <= 5;

              return (
                <SwiperSlide
                  key={tutor?.id ?? index}
                  className="mytutor-teacher-slide">
                  <article className="card-tutor">
                    <span
                      className="mytutor-teacher-card-reflection"
                      aria-hidden="true"
                    />
                    <span
                      className="mytutor-teacher-card-edge"
                      aria-hidden="true"
                    />

                    <div className="mytutor-teacher-photo-frame">
                      {tutor?.url_image && (
                        <img
                          loading="lazy"
                          decoding="async"
                          src={tutor.url_image}
                          alt={getTutorImageAlt(tutor)}
                          className="img-card-tutor"
                        />
                      )}
                    </div>

                    <h3 className="nama-tutor">{tutorName}</h3>

                    <p className="mapel-tutor">
                      Tutor untuk:{" "}
                      {grades || "Informasi jenjang belum tersedia"}
                    </p>

                    {hasValidRating && (
                      <div
                        className="ratting-tutor"
                        aria-label={`Rating ${rating.toFixed(1)} dari 5`}>
                        <span className="mytutor-teacher-rating-value">
                          {rating.toFixed(1)}
                        </span>
                        <span
                          className="mytutor-teacher-rating-stars"
                          aria-hidden="true">
                          {"★".repeat(Math.round(rating))}
                          {"☆".repeat(5 - Math.round(rating))}
                        </span>
                        <span className="mytutor-teacher-rating-label">
                          Rating
                        </span>
                      </div>
                    )}

                    <div className="parent-jurusan">
                      <div
                        className="jurusan-tutor"
                        title={tutor?.jurusan || ""}>
                        {tutor?.jurusan || "-"}
                      </div>

                      <div
                        className="univ-tutor"
                        title={tutor?.universitas || ""}>
                        {tutor?.universitas || "-"}
                      </div>
                    </div>
                  </article>
                </SwiperSlide>
              );
            })}
          </Swiper>
        ) : (
          <p className="mytutor-teacher-empty">Data tutor belum tersedia.</p>
        )}

        {/* BEST TEACHER OF THE MONTH — BARU */}
        <BestTeacherAwards wilayah={regionName} />
      </div>
    </section>
  );
};

export default Tutor;
