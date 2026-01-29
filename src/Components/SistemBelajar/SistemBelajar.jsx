import React, { useEffect, useState } from "react";
import logoUniv from "../../assets/univ/logo_univ.webp";
import { getDataSistemBelajar } from "../../Request/SistemBelajar/getDataSistemBelajar.request";
import "./SistemBelajar.css";

const SistemBelajar = () => {
  const [sistemBelajarData, setSistemBelajarData] = useState([]);

  useEffect(() => {
    const fetchSistemBelajar = async () => {
      try {
        const result = await getDataSistemBelajar();
        setSistemBelajarData(result.data);
      } catch (error) {
        console.error("❌ Gagal fetch data:", error);
      }
    };

    fetchSistemBelajar();
  }, []);

  return (
    <React.Fragment>
      <div className="container-sistem-belajar">
        <div className="parent-box-sistem-belajar">
          <h2 className="title-sistem-belajar">SISTEM BELAJAR</h2>
          <p className="child-title-sistem-belajar">BERSAMA ALFA PRIVAT</p>
          <div className="box-sistem-belajar">
            {sistemBelajarData?.map((stas, index) => (
              <div className="child-box-sistem-belajar" key={index}>
                <img
                  loading="lazy"
                  src={stas?.url_image}
                  alt={`Belajar ${stas?.category.name} dengan metode terbaik di Alfa Privat`}
                  className="img-sistem-belajar"
                />
                <h3 className="sub-title-sistem-belajar">
                  {stas?.category.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
        <div className="parent-logo-univ">
          <h3 className="title-logo-univ">
            Pengajar dari Berbagai Universitas Terbaik
          </h3>
          <img
            loading="lazy"
            src={logoUniv}
            alt="Logo universitas terbaik, mitra pengajar Alfa Privat"
            className="logo-univ"
          />
        </div>
      </div>
    </React.Fragment>
  );
};

export default SistemBelajar;
