import React, { useEffect, useState } from "react";
import { IoCheckmarkSharp } from "react-icons/io5";
import { getDataListMapel } from "../../Request/Mapel/getDataListMapel.request";
import { getDataMapel } from "../../Request/Mapel/getDataMapel.request";
import "./Mapel.css";
import { selectContactCsData } from "../../lib/features/contactCsSlice";
import { useAppSelector } from "../../lib/hooks";

const Mapel = () => {
  const [dataMapel, setDataMapel] = useState(null);
  const [dataListMapel, setDataListMapel] = useState([]);

  const contactData = useAppSelector(selectContactCsData);
  const finalUrl = contactData?.linkCTA;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getDataMapel();
        setDataMapel(result.data[0]);

        const result2 = await getDataListMapel();
        setDataListMapel(result2.data);
      } catch (error) {
        console.error("❌ Gagal fetch data:", error);
      }
    };
    fetchData();
  }, []);

  // if (!dataMapel || !dataListMapel) {
  //   return <Loading />;
  // }
  return (
    <React.Fragment>
      <div className="container-mapel">
        <h2 className="title-mapel">{dataMapel?.title}</h2>
        <p className="child-title-mapel">{dataMapel?.subTitle}</p>
        <div className="parent-list-mapel">
          <div className="child-list-mapel">
            {dataListMapel?.map((list, index) => (
              <button className="btn-mapel" key={index}>
                <IoCheckmarkSharp className="check-icon" />

                {list.title}
              </button>
            ))}
          </div>
        </div>

        <div className="box-cta-mapel">
          <h3 className="title-cta-mapel">TUNGGU APALAGI</h3>
          <p className="child-title-cta-mapel">
            Bantu Maksimalkan Belajar Putra-Putri Anda
          </p>
          <a className="btn-cta-mapel" href={finalUrl}>
            Daftar Sekarang !
          </a>
        </div>
      </div>
    </React.Fragment>
  );
};

export default Mapel;
