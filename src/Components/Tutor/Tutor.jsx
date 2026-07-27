import React, { useEffect, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

// import required modules
import { Autoplay, Pagination } from "swiper/modules";
import { getDataTutorRequest } from "../../Request/Tutor/getDataTutor.request";
import Loading from "../Loading/Loading";
import "./Tutor.css";

const Tutor = () => {
  const [dataTutor, setDataTutor] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getDataTutorRequest();
        setDataTutor(result.data);
      } catch (error) {
        console.error("❌ Error fetching statistik:", error);
      }
    };
    fetchData();
  }, []);

  if (!dataTutor) {
    return <Loading />;
  }
  return (
    <React.Fragment>
      <div className="superparent-container">
        <h2 className="title-tutor">MASTER TEACHER</h2>
        <p className="child-title-tutor">BERPENGALAMAN</p>
        <div className="container-tutor">
          <Swiper
            loop={true} // Enable infinite loop
            slidesPerView={4} // Default number of slides visible
            spaceBetween={30}
            pagination={{
              clickable: true,
            }}
            autoplay={{
              delay: 1200, // Slide change delay (in ms)
            }}
            modules={[Autoplay, Pagination]}
            className="mySwiper"
            breakpoints={{
              320: {
                slidesPerView: 1, // 1 slide on mobile
                spaceBetween: 10,
              },
              768: {
                slidesPerView: 2, // 2 slides on tablets
                spaceBetween: 15,
              },
              1024: {
                // 4 slides on desktop
                spaceBetween: 30,
              },
            }}>
            <>
              {dataTutor?.map((tutor, index) => (
                <SwiperSlide key={index}>
                  <div className="card-tutor">
                    <img
                      loading="lazy"
                      src={tutor?.url_image}
                      alt={`Foto ${tutor?.nama}, seorang tutor berpengalaman di bidang ${tutor?.jurusan}`}
                      className="img-card-tutor"
                    />
                    <h3 className="nama-tutor">{tutor.nama}</h3>

                    <p className="mapel-tutor">
                      Tutor untuk:{" "}
                      {tutor?.Grades && tutor.Grades.length > 0
                        ? tutor?.Grades.map((grade, i) => (
                            <span key={i}>
                              {grade?.title}
                              {i < tutor.Grades.length - 1 ? ", " : ""}
                            </span>
                          ))
                        : "Tidak ada data grade"}
                    </p>
                    <p className="ratting-tutor">
                      <strong>5.0</strong>
                      <br />
                      Rating
                    </p>
                    <div className="parent-jurusan">
                      <button className="jurusan-tutor">
                        {tutor?.jurusan}
                      </button>
                      <button className="univ-tutor">
                        {tutor?.universitas}
                      </button>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </>
          </Swiper>
        </div>
      </div>
    </React.Fragment>
  );
};

export default Tutor;
