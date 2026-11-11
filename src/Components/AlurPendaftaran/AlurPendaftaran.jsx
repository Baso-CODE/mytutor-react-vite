import React, { useEffect, useState } from "react";

import arrowAlurAtas from "../../assets/alur_pendaftaran/alur_pendaftaran_icon_atas.webp";
import arrowAlurBawah from "../../assets/alur_pendaftaran/alur_pendaftaran_icon_bawah.webp";

import { getDataAlurPendaftaran } from "../../Request/AlurPendaftaran/getDataAlurPendaftran.request";
import { getDataListAlurPendaftaran } from "../../Request/AlurPendaftaran/getDataListAlurPendaftaran.request";

import RotatingCTA from "../RotatingCTA/RotatingCTA";
import "./AlurPendaftaran.css";

const AlurPendaftaran = () => {
  const [alurPendaftaran, setAlurPendaftaran] = useState(null);
  const [listAlurPendaftaran, setListAlurPendaftaran] = useState([]);

  // ==========================================
  // FETCH DATA
  // ==========================================

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        const [result, resultList] = await Promise.all([
          getDataAlurPendaftaran(),
          getDataListAlurPendaftaran(),
        ]);

        if (!isMounted) return;

        setAlurPendaftaran(result?.data?.[0] ?? null);

        setListAlurPendaftaran(
          Array.isArray(resultList?.data) ? resultList.data : [],
        );
      } catch (error) {
        console.error("Gagal mengambil data alur pendaftaran:", error);
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="container-alur-pendaftaran">
      {/* ======================================
          SECTION HEADER
      ====================================== */}
      <div className="mytutor-alur-heading">
        <h2 className="title-alur-pendaftaran">
          {alurPendaftaran?.title || "Alur Pendaftaran"}
        </h2>

        {alurPendaftaran?.description && (
          <p className="child-alur-pendaftaran">
            {alurPendaftaran.description}
          </p>
        )}
      </div>

      {/* ======================================
          REGISTRATION STEPS
      ====================================== */}
      <div className="box-alur-pendafataran">
        {listAlurPendaftaran.map((alur, index) => (
          <React.Fragment key={alur?.id ?? index}>
            {/* LIQUID GLASS STEP CARD */}
            <article className="child-box-alur-pendaftaran">
              {/* GLASS TOP REFLECTION */}
              <span
                className="mytutor-alur-card-reflection"
                aria-hidden="true"
              />

              {/* INNER GLASS EDGE */}
              <span className="mytutor-alur-card-edge" aria-hidden="true" />

              {/* CONTENT */}
              <div className="mytutor-alur-card-content">
                <h3 className="child-title-alur">{alur?.title}</h3>

                <div className="desk-alur-pendaftaran">{alur?.description}</div>
              </div>
            </article>

            {/* CONNECTING ARROW */}
            {index < listAlurPendaftaran.length - 1 && (
              <div className="arrow-alur" aria-hidden="true">
                <img
                  loading="lazy"
                  className="icon-alur-pendaftaran"
                  src={index % 2 === 0 ? arrowAlurAtas : arrowAlurBawah}
                  alt=""
                />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* ======================================
          CONSULTATION LIQUID GLASS CTA
      ====================================== */}
      <div className="parent-box-konsultasikan-kebutuhan">
        {/* GLASS REFLECTION */}
        <span className="mytutor-alur-cta-reflection" aria-hidden="true" />

        {/* TOP SPECULAR LIGHT */}
        <span className="mytutor-alur-cta-edge" aria-hidden="true" />

        <div className="mytutor-alur-cta-content">
          <h3 className="title-konsultasikan-kebutuhan">
            Konsultasikan Kebutuhan Anda Sekarang
          </h3>

          <RotatingCTA className="btn-chat-us-now">
            <span>Chat Us Now!</span>
          </RotatingCTA>
        </div>
      </div>
    </section>
  );
};

export default AlurPendaftaran;
