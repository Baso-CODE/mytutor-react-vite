import { useEffect, useState } from "react";

import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";

import { getDataTutorRequest } from "../../Request/Tutor/getDataTutor.request";
import Loading from "../Loading/Loading";

import "./Tutor.css";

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

  // ========================================
  // NORMALIZE REGION NAME
  // ========================================

  const regionName = typeof wilayah === "string" ? wilayah.trim() : "";

  const hasRegion = regionName.length > 0;

  // ========================================
  // DYNAMIC SEO CONTENT
  // ========================================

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

  // ========================================
  // FETCH TUTOR DATA
  // ========================================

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

  // ========================================
  // DYNAMIC IMAGE ALT
  // ========================================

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

  // ========================================
  // LOADING
  // ========================================

  if (isLoading) {
    return <Loading />;
  }

  // ========================================
  // RENDER
  // ========================================

  return (
    <section
      className="mytutor-teacher-section"
      aria-label={
        hasRegion
          ? `Profil tutor les privat ${regionName}`
          : "Profil Master Teacher Alfa Privat"
      }>
      {/* DYNAMIC HEADER */}
      <div className="mytutor-teacher-heading">
        <h2 className="title-tutor">{selectedContent.title}</h2>

        <p className="child-title-tutor">{selectedContent.subtitle}</p>
      </div>

      {/* SWIPER CONTAINER */}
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
                  {/* LIQUID GLASS CARD */}
                  <article className="card-tutor">
                    {/* TOP GLASS REFLECTION */}
                    <span
                      className="mytutor-teacher-card-reflection"
                      aria-hidden="true"
                    />

                    {/* GLASS EDGE HIGHLIGHT */}
                    <span
                      className="mytutor-teacher-card-edge"
                      aria-hidden="true"
                    />

                    {/* TUTOR PHOTO */}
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

                    {/* TUTOR NAME */}
                    <h3 className="nama-tutor">{tutorName}</h3>

                    {/* GRADES */}
                    <p className="mapel-tutor">
                      Tutor untuk:{" "}
                      {grades || "Informasi jenjang belum tersedia"}
                    </p>

                    {/* ACTUAL RATING */}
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

                    {/* EDUCATION GLASS PANELS */}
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
      </div>
    </section>
  );
};

export default Tutor;
