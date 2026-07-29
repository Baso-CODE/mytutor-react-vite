import { useEffect, useState } from "react";
import { getDataKeunggulan } from "../../Request/Keunggulan/getDataKeunggulan.request";
import { getDataListKeunggulan } from "../../Request/Keunggulan/getDataListKeunggulan.request";
import "./Keunggulan.css";

const Keunggulan = () => {
  const [keunggulan, setKeunggulan] = useState(null);
  const [listKeunggulan, setListKeunggulan] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getDataKeunggulan();
        setKeunggulan(result.data[0]);

        const result2 = await getDataListKeunggulan();
        setListKeunggulan(result2.data);
      } catch (error) {
        console.error("❌ Gagal fetch data:", error);
      }
    };
    fetchData();
  }, []);
  // if (!keunggulan || !listKeunggulan) {
  //   return <Loading />;
  // }
  return (
    <section className="keunggulan-section">
      <h2 className="keunggulan-title">{keunggulan?.title}</h2>
      <p>{keunggulan?.subTitle}</p>
      <img
        loading="lazy"
        src="/images/image-hero-keunggulan-my-tutor-by-alfa.webp"
        alt="Highlighting the advantages of private tutoring"
        className="keunggulan-image"
      />
      <div className="keunggulan-list">
        {listKeunggulan?.map((item, index) => (
          <div className="keunggulan-item" key={index}>
            <img
              loading="lazy"
              src={item?.url_image}
              alt={`Icon representing ${item?.title}`}
              className="keunggulan-icon"
            />
            <div className="keunggulan-text">
              <h3 className="keunggulan-item-title">{item?.title}</h3>
              <p className="keunggulan-item-description">{item?.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Keunggulan;
