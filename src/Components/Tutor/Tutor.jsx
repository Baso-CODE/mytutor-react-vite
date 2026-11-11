import { useEffect, useState } from "react";

import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";

import { getDataTutorRequest } from "../../Request/Tutor/getDataTutor.request";
import Loading from "../Loading/Loading";

import "./Tutor.css";

const Tutor = () => {
  const [dataTutor, setDataTutor] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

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

  if (isLoading) {
    return <Loading />;
  }

  return (
    <section className="mytutor-teacher-section">
      {/* HEADER */}
      <div className="mytutor-teacher-heading">
        <h2 className="title-tutor">MASTER TEACHER</h2>
        <p className="child-title-tutor">BERPENGALAMAN</p>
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
            {dataTutor.map((tutor, index) => (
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
                    <img
                      loading="lazy"
                      decoding="async"
                      src={tutor?.url_image}
                      alt={`Foto ${tutor?.nama || "tutor"}${
                        tutor?.jurusan ? `, jurusan ${tutor.jurusan}` : ""
                      }`}
                      className="img-card-tutor"
                    />
                  </div>

                  {/* TUTOR NAME */}
                  <h3 className="nama-tutor">
                    {tutor?.nama || "Tutor Edukids"}
                  </h3>

                  {/* GRADES */}
                  <p className="mapel-tutor">
                    Tutor untuk:{" "}
                    {Array.isArray(tutor?.Grades) && tutor.Grades.length > 0
                      ? tutor.Grades.map((grade) => grade?.title)
                          .filter(Boolean)
                          .join(", ")
                      : "Informasi jenjang belum tersedia"}
                  </p>

                  {/* RATING
                      Menggunakan nilai tampilan yang sebelumnya
                      sudah ada. Pastikan sesuai data aktual.
                  */}
                  <div className="ratting-tutor">
                    <span className="mytutor-teacher-rating-value">5.0</span>

                    <span className="mytutor-teacher-rating-stars">★★★★★</span>

                    <span className="mytutor-teacher-rating-label">Rating</span>
                  </div>

                  {/* EDUCATION GLASS PANELS */}
                  <div className="parent-jurusan">
                    <div className="jurusan-tutor" title={tutor?.jurusan || ""}>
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
            ))}
          </Swiper>
        ) : (
          <p className="mytutor-teacher-empty">Data tutor belum tersedia.</p>
        )}
      </div>
    </section>
  );
};

export default Tutor;
