import React, { useEffect, useState } from "react";
import { FaWhatsapp, FaXmark } from "react-icons/fa6";
import diskon from "../../assets/diskon alfa.webp";
import { selectContactCsData } from "../../lib/features/contactCsSlice";
import { useAppSelector } from "../../lib/hooks";
import { getDataListCTAFooter } from "../../Request/FooterCTA/getDataListFooterCTA.request";
import "./FloatWa.css";

const FloatWa = () => {
  const contactData = useAppSelector(selectContactCsData);
  const finalUrl = contactData?.linkCTA;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const openModal = () => {
    setIsModalOpen(true);
    setIsClosing(false);
  };

  const closeModal = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsModalOpen(false);
    }, 500);
  };

  const [dataListCTABottom, setDataListCTABottom] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result2 = await getDataListCTAFooter();
        setDataListCTABottom(result2.data);
      } catch (error) {
        console.error("❌ Gagal fetch data:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <React.Fragment>
      <div className="whatsapp-container">
        <a
          className="parent-diskon"
          href={finalUrl}
          target="_blank"
          rel="noopener noreferrer">
          <img
            loading="lazy"
            className="img-diskon"
            src={diskon}
            alt="Diskon Alfa"
          />
        </a>

        {isModalOpen && (
          <div className={`modal ${isClosing ? "fade-down" : ""}`}>
            <div className="modal-content">
              <div className="parent-title-modal">
                <h3 className="text-pilih-cs">Pilih Customer Service</h3>
                <FaXmark className="close" onClick={closeModal} />
              </div>
              <ul className="service-list">
                {dataListCTABottom?.map((item, index) => (
                  <div key={index}>
                    <a
                      href={item?.linkCTA}
                      target="_blank"
                      rel="noopener noreferrer">
                      <li className="service-item">
                        <FaWhatsapp className="img-float-wa" />
                        <div className="service-link">
                          {item?.adminName} - {item?.phoneNumber}
                          <br />
                          <span className="text-cs-edm">
                            (Customer Service)
                          </span>
                        </div>
                      </li>
                    </a>
                  </div>
                ))}
              </ul>
            </div>
          </div>
        )}

        <div className="main-parent-float-wa">
          <label className="label-cta" htmlFor="">
            Chat With Us
          </label>
          <div className="whatsapp-float">
            <button className="whatsapp-btn" onClick={openModal}>
              <FaWhatsapp className="icon-wa" />
              <span className="whatsapp-badge">1</span>
            </button>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default FloatWa;
