import { useEffect, useState } from "react";
import { IoCheckmarkSharp } from "react-icons/io5";

import { getDataListMapel } from "../../Request/Mapel/getDataListMapel.request";
import { getDataMapel } from "../../Request/Mapel/getDataMapel.request";

import RotatingCTA from "../RotatingCTA/RotatingCTA";
import "./Mapel.css";

const Mapel = () => {
  const [dataMapel, setDataMapel] = useState(null);
  const [dataListMapel, setDataListMapel] = useState([]);

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        const [result, resultList] = await Promise.all([
          getDataMapel(),
          getDataListMapel(),
        ]);

        if (!isMounted) return;

        setDataMapel(result?.data?.[0] ?? null);
        setDataListMapel(
          Array.isArray(resultList?.data) ? resultList.data : [],
        );
      } catch (error) {
        console.error("Gagal mengambil data mata pelajaran:", error);
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="container-mapel">
      {/* HEADER */}
      <div className="mytutor-mapel-heading">
        <h2 className="title-mapel">{dataMapel?.title || "Mata Pelajaran"}</h2>

        {dataMapel?.subTitle && (
          <p className="child-title-mapel">{dataMapel.subTitle}</p>
        )}
      </div>

      {/* LIST MATA PELAJARAN */}
      <div className="parent-list-mapel">
        <ul className="child-list-mapel">
          {dataListMapel.map((list, index) => (
            <li className="btn-mapel" key={list?.id ?? index}>
              {/* BLUE LIQUID GLASS CHECKLIST */}
              <span className="mytutor-mapel-check-glass" aria-hidden="true">
                <span className="mytutor-mapel-check-reflection" />

                <IoCheckmarkSharp className="check-icon" />
              </span>

              <span className="mytutor-mapel-text">{list?.title}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* LIQUID GLASS CTA */}
      <div className="box-cta-mapel">
        {/* GLASS REFLECTION */}
        <span className="mytutor-mapel-cta-reflection" aria-hidden="true" />

        {/* TOP LIGHT EDGE */}
        <span className="mytutor-mapel-cta-edge" aria-hidden="true" />

        <div className="mytutor-mapel-cta-content">
          <h3 className="title-cta-mapel">TUNGGU APALAGI</h3>

          <p className="child-title-cta-mapel">
            Bantu Maksimalkan Belajar Putra-Putri Anda
          </p>

          <RotatingCTA className="btn-cta-mapel">
            <span>Daftar Sekarang!</span>
          </RotatingCTA>
        </div>
      </div>
    </section>
  );
};

export default Mapel;
