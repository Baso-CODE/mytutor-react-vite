import React, { useEffect, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

// import required modules
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { getDataSlideLogoSekolah } from "../../Request/SlideLogoSekolah/getDataSlideLogoSekolah.request";
import "./SlideLogoSekolah.css";

const SlideLogoSekolah = () => {
  const [dataLogoSekolah, setDataLogoSekolah] = useState([]);

  useEffect(() => {
    const fetchAboutUs = async () => {
      try {
        const result = await getDataSlideLogoSekolah();
        setDataLogoSekolah(result.data);
      } catch (error) {
        console.error("❌ Gagal fetch data About Us:", error);
      }
    };

    fetchAboutUs();
  }, []);

  // if (!dataLogoSekolah) {
  //   return <Loading />;
  // }

  return (
    <React.Fragment>
      <div className="container-marquee">
        <h2 className="title-marquee">ASAL SEKOLAH</h2>
        <p className="child-title-marquee">SISWA ALFA PRIVAT</p>
        <Swiper
          loop={true}
          spaceBetween={30}
          pagination={{ clickable: true }}
          autoplay={{
            delay: 800,
            disableOnInteraction: false,
          }}
          breakpoints={{
            480: { slidesPerView: 1, spaceBetween: 10 },
            768: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 30 },
            1025: { slidesPerView: 3, spaceBetween: 30 },
          }}
          modules={[Autoplay, Pagination, Navigation]}
          className="mySwiper">
          {dataLogoSekolah?.map((logo, index) => (
            <SwiperSlide key={index}>
              <img
                loading="lazy"
                src={logo?.url_image}
                alt={logo?.name_sekolah}
                className="logo-sekolah"
              />
            </SwiperSlide>
          ))}
          {dataLogoSekolah?.map((logo, index) => (
            <SwiperSlide key={index}>
              <img
                loading="lazy"
                src={logo?.url_image}
                alt={logo?.name_sekolah}
                className="logo-sekolah"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </React.Fragment>
  );
};

export default SlideLogoSekolah;
