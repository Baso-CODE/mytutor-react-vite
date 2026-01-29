import React, { useEffect, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

// import required modules
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { getDataListTestimoni } from "../../Request/Testimoni/getDataListTestimoni.request";
import { getDataTestimoni } from "../../Request/Testimoni/getDataTestimoni.request";
import "./Testimoni.css";

const Testimoni = () => {
  const [dataTestimoni, setDataTestimoni] = useState(null);

  const [dataListTestimoni, setDataListTestimoni] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getDataTestimoni();

        setDataTestimoni(result.data[0]);

        const result2 = await getDataListTestimoni();
        setDataListTestimoni(result2.data);
      } catch (error) {
        console.error("❌ Gagal fetch data:", error);
      }
    };
    fetchData();
  }, []);
  // if (!dataTestimoni || !dataListTestimoni) {
  //   return <Loading />;
  // }
  return (
    <React.Fragment>
      <section id="testimoni" className="container-testimoni">
        <h2 className="title-testimoni">{dataTestimoni?.title}</h2>
        <p className="child-title-testimoni">{dataTestimoni?.subTitle}</p>
        <Swiper
          do
          loop={true} // Infinite loop
          spaceBetween={30}
          pagination={{
            clickable: true,
          }}
          autoplay={{
            delay: 1500, // Slide change delay (in ms)
          }}
          breakpoints={{
            // when window width is <= 480px (mobile)
            480: {
              slidesPerView: 2, // Display 1 slide
              spaceBetween: 10,
            },
            // when window width is <= 768px (tablet)
            768: {
              slidesPerView: 2, // Display 2 slides
              spaceBetween: 20,
            },
            // when window width is <= 1024px (tablet)
            1024: {
              slidesPerView: 3, // Display 3 slides
              spaceBetween: 30,
            },
            // when window width is > 1024px (desktop)
            1025: {
              slidesPerView: 4, // Display 4 slides (default for desktop)
              spaceBetween: 30,
            },
          }}
          modules={[Autoplay, Pagination, Navigation]}
          className="mySwiper">
          {dataListTestimoni?.map((logo, index) => (
            <SwiperSlide key={index}>
              <img
                loading="lazy"
                src={logo?.url_image}
                alt={`Testimoni dari ${logo?.title} - Siswa kami yang puas`}
                className="img-testimoni-siswa"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
    </React.Fragment>
  );
};

export default Testimoni;
