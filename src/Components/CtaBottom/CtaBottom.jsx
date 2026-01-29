import React, { useEffect, useState } from "react";
import { getDataFooterCTA } from "../../Request/FooterCTA/getDataFooterCTA.request";
import { getDataListCTAFooter } from "../../Request/FooterCTA/getDataListFooterCTA.request";
import "./CtaBottom.css";

const CtaBottom = () => {
  const [dataCTABottom, setDataCTABottom] = useState(null);
  const [dataListCTABottom, setDataListCTABottom] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getDataFooterCTA();
        setDataCTABottom(result.data[0]);

        const result2 = await getDataListCTAFooter();
        setDataListCTABottom(result2.data);
      } catch (error) {
        console.error("❌ Gagal fetch data:", error);
      }
    };
    fetchData();
  }, []);

  // if (!dataCTABottom || !dataListCTABottom) {
  //   return <Loading />;
  // }
  return (
    <React.Fragment>
      <div className="supercontainer-cta-bottom">
        <h2 className="title-cta-bottom">{dataCTABottom?.title}</h2>
        <p className="desk-cta-bottom">{dataCTABottom?.description}</p>
        <div className="container-cta-bottom">
          {dataListCTABottom?.map((list, index) => (
            <div className="box-cta-bottom" key={index}>
              <h3 className="nama-cs">
                {list?.phoneNumber} <br /> {list?.adminName}
              </h3>
              <a className="btn-cta-bottom" href={list?.linkCTA}>
                <span class="material-symbols-outlined">call</span> Chat Us Now
                !
              </a>
            </div>
          ))}
        </div>
      </div>
    </React.Fragment>
  );
};

export default CtaBottom;
