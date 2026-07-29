import { useEffect, useState } from "react";
import logoAlfa from "../../assets/logo alfa.webp";
import { getDataAboutUs } from "../../Request/AboutUs/getDataAboutUs.request";
import "./AboutUs.css";

const AboutUs = () => {
  const [aboutData, setAboutData] = useState([]);

  useEffect(() => {
    const fetchAboutUs = async () => {
      try {
        const result = await getDataAboutUs();
        setAboutData(result.data[0]);
      } catch (error) {
        console.error("❌ Gagal fetch data About Us:", error);
      }
    };

    fetchAboutUs();
  }, []);

  // if (!aboutData) {
  //   return <Loading />;
  // }

  return (
    <div id="tentangkami" className="container-aboutus">
      <div className="parent-img-aboutus">
        <img
          loading="lazy"
          src={logoAlfa}
          alt="Tentang Kami Matrix Tutoring | Lembaga Les Privat terbaik untuk memberikan layanan yang ideal"
          className="img-aboutus"
        />
      </div>
      <div className="text-aboutus">
        <h2 className="title-aboutus">{aboutData?.title}</h2>
        <p className="desk-aboutus">{aboutData?.description}</p>
      </div>
    </div>
  );
};

export default AboutUs;
