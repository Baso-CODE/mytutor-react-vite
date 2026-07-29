import React, { useEffect, useState } from "react";
import { getDataStatistikAlfa } from "../../Request/StatistikAlfa/getDataStatistikAlfa.request";
import "./Statistik.css";

const Statistik = () => {
  const [statistikAlfa, setStatistikAlfa] = useState([]);

  useEffect(() => {
    const fetchStatistik = async () => {
      try {
        const result = await getDataStatistikAlfa();
        setStatistikAlfa(result.data);
      } catch (error) {
        console.error("❌ Error fetching statistik:", error);
      }
    };

    fetchStatistik();
  }, []);

  return (
    <React.Fragment>
      <div className="container-statistik">
        <div className="box-statistik">
          {statistikAlfa?.map((stas, index) => (
            <div className="parent-statistik" key={index}>
              <img
                loading="lazy"
                src={stas?.url_image}
                alt={`Statistik Alfa - ${stas?.title}`}
                className="img-statistik"
                width={60}
                height={90}
              />
              <p className="count-statistik">
                <strong>{stas?.description}</strong>
              </p>
              <p className="desk-statistik">{stas?.title}</p>
            </div>
          ))}
        </div>
      </div>
    </React.Fragment>
  );
};

export default Statistik;
