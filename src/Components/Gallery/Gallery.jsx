import React, { useEffect, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "./Gallery.css";

// import required modules
import { Autoplay, Pagination } from "swiper/modules";
import { getDataGalleryBelajar } from "../../Request/GalleryBelajar/getDataGalleryBelajar.request";
import { getDataListGalleryBelajar } from "../../Request/GalleryBelajar/getDataListGalleryBelajar.request";

const Gallery = () => {
  const [galleryBelajar, setGalleryBelajar] = useState(null);
  const [listGalleryBelajar, setListGalleryBelajar] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getDataGalleryBelajar();
        setGalleryBelajar(result.data[0]);

        const result2 = await getDataListGalleryBelajar();
        setListGalleryBelajar(result2.data);
      } catch (error) {
        console.error("❌ Gagal fetch data:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <>
      <div id="gallery" className="container-gallery">
        <h2 className="title-gallery">{galleryBelajar?.title}</h2>
        <p className="child-title-testimoni">{galleryBelajar?.subTitle}</p>
        <Swiper
          loop={true}
          autoplay={{
            delay: 1000,
          }}
          slidesPerView={3} // Default value for larger screens
          spaceBetween={30}
          pagination={{
            clickable: true,
          }}
          modules={[Pagination, Autoplay]}
          className="mySwiper"
          breakpoints={{
            // When window width is >= 320px
            320: {
              slidesPerView: 1, // Show 1 slide for small screens
              spaceBetween: 10,
            },
            // When window width is >= 480px
            480: {
              slidesPerView: 2, // Show 2 slides for small tablet screens
              spaceBetween: 15,
            },
            // When window width is >= 768px
            768: {
              slidesPerView: 3, // Show 3 slides for medium screens (tablets and larger)
              spaceBetween: 20,
            },
            // When window width is >= 1024px
            1024: {
              slidesPerView: 3, // Show 4 slides for larger screens (desktops)
              spaceBetween: 30,
            },
          }}>
          {listGalleryBelajar?.map((item, index) => (
            <SwiperSlide key={index}>
              <img
                loading="lazy"
                className="img-gallery"
                src={item?.url_image}
                alt={`Explore ${item?.title} - A glimpse into our learning journey`}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
};

export default Gallery;
