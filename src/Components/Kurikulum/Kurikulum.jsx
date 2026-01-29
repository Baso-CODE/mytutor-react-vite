import React, { useEffect, useState } from "react";
import { getDataKurikulum } from "../../Request/Kurikulum/getDataKurikulum.request";
import "./Kurikulum.css";

const Kurikulum = () => {
  const [kurikulumData, setKurikulumData] = useState(null);

  useEffect(() => {
    const fetchKurikulum = async () => {
      try {
        const result = await getDataKurikulum();
        setKurikulumData(result.data[0]);
      } catch (error) {
        console.error("❌ Gagal fetch data:", error);
      }
    };

    fetchKurikulum();
  }, []);

  // if (!kurikulumData) {
  //   return <Loading />;
  // }
  return (
    <React.Fragment>
      <div className="container-kurikulum">
        <div className="text-kurikulum">
          <h2 className="title-kurikulum">
            {kurikulumData?.titleComponentKurikulum}
          </h2>
          <p className="desk-kurikulum">
            {kurikulumData?.descriptionComponent}
          </p>
          <img
            loading="lazy"
            src={kurikulumData?.url_logoImage}
            alt="Logo representing the curriculum overview"
            className="logo-kurikulum"
          />
        </div>
        <img
          loading="lazy"
          src={kurikulumData?.url_listImage}
          alt="Visual representation of the curriculum details"
          className="img-list-kurikulum"
        />
      </div>
    </React.Fragment>
  );
};

export default Kurikulum;
