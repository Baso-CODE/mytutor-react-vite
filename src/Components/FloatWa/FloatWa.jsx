import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faClose } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useEffect, useState } from "react";
import diskon from "../../assets/diskon alfa.webp";
import { getDataListCTAFooter } from "../../Request/FooterCTA/getDataListFooterCTA.request";
import "./FloatWa.css";
import { selectContactCsData } from "../../lib/features/contactCsSlice";
import { useAppSelector } from "../../lib/hooks";

const FloatWa = () => {
  const contactData = useAppSelector(selectContactCsData);
  const finalUrl = contactData?.linkCTA;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false); // Menambahkan status untuk animasi penutupan modal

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
  // if (!dataListCTABottom) {
  //   return <Loading />;
  // }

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
                <FontAwesomeIcon
                  className="close"
                  onClick={closeModal}
                  icon={faClose}
                />
              </div>
              <ul className="service-list">
                {dataListCTABottom?.map((item, index) => (
                  <div key={index}>
                    <a
                      href={item?.linkCTA}
                      target="_blank"
                      rel="noopener noreferrer">
                      <li className="service-item">
                        <img
                          loading="lazy"
                          src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/WhatsApp_icon.png/598px-WhatsApp_icon.png?20200503174721"
                          alt="WhatsApp Icon"
                          className="img-float-wa"
                        />
                        <div
                          target="_blank"
                          rel="noopener noreferrer"
                          className="service-link">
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
        {/* Floating WhatsApp Button */}
        <div className="main-parent-float-wa">
          <label className="label-cta" htmlFor="">
            Chat With Us
          </label>
          <div className="whatsapp-float">
            <button className="whatsapp-btn" onClick={openModal}>
              <FontAwesomeIcon className="icon-wa" icon={faWhatsapp} />
              <span className="whatsapp-badge">1</span>{" "}
              {/* Badge dengan angka 1 */}
            </button>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default FloatWa;
