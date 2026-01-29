import React, { useEffect, useState } from "react";
import arrowAlurAtas from "../../assets/alur_pendaftaran/alur_pendaftaran_icon_atas.webp";
import arrowAlurBawah from "../../assets/alur_pendaftaran/alur_pendaftaran_icon_bawah.webp";
import { getDataAlurPendaftaran } from "../../Request/AlurPendaftaran/getDataAlurPendaftran.request";
import { getDataListAlurPendaftaran } from "../../Request/AlurPendaftaran/getDataListAlurPendaftaran.request";
import "./AlurPendaftaran.css";
import { useAppSelector } from "../../lib/hooks";
import { selectContactCsData } from "../../lib/features/contactCsSlice";

const AlurPendaftaran = () => {
  const [alurPendaftaran, setAlurPendaftaran] = useState(null);
  const [listAlurPendaftaran, setListAlurPendaftran] = useState([]);

  const contactData = useAppSelector(selectContactCsData);
  const finalUrl = contactData?.linkCTA;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getDataAlurPendaftaran();
        setAlurPendaftaran(result.data[0]);

        const result2 = await getDataListAlurPendaftaran();
        setListAlurPendaftran(result2.data);
      } catch (error) {
        console.error("❌ Gagal fetch data:", error);
      }
    };
    fetchData();
  }, []);
  // if (!alurPendaftaran || !listAlurPendaftaran) {
  //   return <Loading />;
  // }

  return (
    <React.Fragment>
      <div className="container-alur-pendaftaran">
        <h2 className="title-alur-pendaftaran">{alurPendaftaran?.title}</h2>
        <p className="child-alur-pendaftaran">{alurPendaftaran?.description}</p>
        <div className="box-alur-pendafataran">
          {listAlurPendaftaran?.map((alur, index) => (
            <React.Fragment key={index}>
              <div className="child-box-alur-pendaftaran">
                <h3 className="child-title-alur">{alur?.title}</h3>
                <div className="desk-alur-pendaftaran">{alur?.description}</div>
              </div>

              {index < listAlurPendaftaran?.length - 1 && (
                <p className="arrow-alur">
                  <img
                    loading="lazy"
                    className="icon-alur-pendaftaran"
                    src={index % 2 === 0 ? arrowAlurAtas : arrowAlurBawah}
                    alt={`Ikon panah alur pendaftaran Alfa Privat - langkah ${
                      index + 1
                    } menuju bimbingan belajar terbaik`}
                  />
                </p>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="parent-box-konsultasikan-kebutuhan">
          <h3 className="title-konsultasikan-kebutuhan">
            Konsultasikan Kebutuhan Anda Sekarang
          </h3>
          <a className="btn-chat-us-now" href={finalUrl}>
            Chat Us Now !
          </a>
        </div>
      </div>
    </React.Fragment>
  );
};

export default AlurPendaftaran;
