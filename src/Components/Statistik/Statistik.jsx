import { useEffect, useState } from "react";

import { getDataStatistikAlfa } from "../../Request/StatistikAlfa/getDataStatistikAlfa.request";

import "./Statistik.css";

const Statistik = () => {
  const [statistikAlfa, setStatistikAlfa] = useState([]);

  useEffect(() => {
    let isMounted = true;

    const fetchStatistik = async () => {
      try {
        const result = await getDataStatistikAlfa();

        if (isMounted) {
          setStatistikAlfa(Array.isArray(result?.data) ? result.data : []);
        }
      } catch (error) {
        console.error("Gagal mengambil data statistik Alfa:", error);
      }
    };

    fetchStatistik();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="container-statistik" aria-label="Statistik Alfa Privat">
      <div className="box-statistik">
        {/* TOP GLASS REFLECTION */}
        <span className="mytutor-statistik-reflection" aria-hidden="true" />

        {/* TOP LIGHT EDGE */}
        <span className="mytutor-statistik-edge" aria-hidden="true" />

        {/* AMBIENT LIGHT */}
        <span className="mytutor-statistik-glow" aria-hidden="true" />

        {statistikAlfa.map((stas, index) => (
          <div className="parent-statistik" key={stas?.id ?? index}>
            {/* GLASS CARD REFLECTION */}
            <span
              className="mytutor-statistik-card-reflection"
              aria-hidden="true"
            />

            {/* ICON */}
            <div className="mytutor-statistik-icon-wrapper">
              <img
                loading="lazy"
                decoding="async"
                src={stas?.url_image}
                alt=""
                className="img-statistik"
                width={60}
                height={90}
              />
            </div>

            {/* STATISTIC VALUE */}
            <p className="count-statistik">
              <strong>{stas?.description}</strong>
            </p>

            {/* STATISTIC LABEL */}
            <p className="desk-statistik">{stas?.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Statistik;
