import React from "react";
import "swiper/css";
import "swiper/css/pagination";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "./SlideLogoSekolah.css";

const DUMMY_LOGO_SEKOLAH = [
  {
    url_image: "/images/slide-logo-sekolah/asal-sekolah-siswa-1.webp",
    name_sekolah:
      "Jakarta International School, Binus University, Nort Jakarta International School",
  },
  {
    url_image: "/images/slide-logo-sekolah/asal-sekolah-siswa-2.webp",
    name_sekolah:
      "Ipeka Sekolah Kristen, GMIS, Sekolah Pelita Harapan, The New Zealand School",
  },
  {
    url_image: "/images/slide-logo-sekolah/asal-sekolah-siswa-3.webp",
    name_sekolah:
      "Global Jaya School, Yayasan Panca Dharma, Global Sevilla Pulo Mas Campus, SIS",
  },
];

const SlideLogoSekolah = () => {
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
          {DUMMY_LOGO_SEKOLAH.map((logo, index) => (
            <SwiperSlide key={index}>
              <img
                loading="lazy"
                src={logo.url_image}
                alt={logo.name_sekolah}
                className="logo-sekolah"
              />
            </SwiperSlide>
          ))}
          {DUMMY_LOGO_SEKOLAH.map((logo, index) => (
            <SwiperSlide key={`dup-${index}`}>
              <img
                loading="lazy"
                src={logo.url_image}
                alt={logo.name_sekolah}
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
