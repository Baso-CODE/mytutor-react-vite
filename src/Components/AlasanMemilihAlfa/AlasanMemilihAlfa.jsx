import React, { useEffect, useState } from "react";
import iconCheck from "../../assets/icon_check.webp";

import { getDataAlasanMemilihAlfa } from "../../Request/AlasanMemilihAlfa/getDataAlsanMemilihAlfa.request";
import { getDataListAlsanMemilihAlfa } from "../../Request/AlasanMemilihAlfa/getDataListAlasanMemilihAlfa.request";
import "./AlasanMemilihAlfa.css";

const AlasanMemilihAlfa = () => {
  const [alasanMemilihAlfaData, setAlasanMemilihData] = useState(null);
  const [listAlasanMemilihAlfaData, setListAlasanMemilihData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getDataAlasanMemilihAlfa();
        setAlasanMemilihData(result.data[0]);
        const response = await getDataListAlsanMemilihAlfa();
        setListAlasanMemilihData(response.data);
      } catch (error) {
        console.error("❌ Gagal fetch data:", error);
      }
    };

    fetchData();
  }, []);

  // if (!alasanMemilihAlfaData || !listAlasanMemilihAlfaData) {
  //   return <Loading />;
  // }
  return (
    <React.Fragment>
      <div className="container-alasan-alfa">
        <img
          loading="lazy"
          src={alasanMemilihAlfaData?.url_image}
          alt={
            alasanMemilihAlfaData?.title || "Why Choose Alfa Private Tutoring"
          }
          className="model-alasan-alfa"
        />
        <div className="text-alasan-alfa">
          <h2 className="title-alasan-alfa">{alasanMemilihAlfaData?.title}</h2>
          <div className="parent-list-alasan-alfa">
            {listAlasanMemilihAlfaData?.map((list, index) => (
              <li className="list-alasan-alfa" key={index}>
                <img
                  loading="lazy"
                  src={iconCheck}
                  className="icon-list-alasan-alfa"
                  alt="Check Icon"
                />{" "}
                {list?.title}
              </li>
            ))}
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default AlasanMemilihAlfa;
