import React, { useEffect, useState } from "react";
import "./Footer.css";
// import logo_edm from "../../assets/logo_edm.png";
import { useNavigate } from "react-router-dom";
import { getDataListCTAFooter } from "../../Request/FooterCTA/getDataListFooterCTA.request";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const navigate = useNavigate();

  const goToBimbelSnbt = () => {
    navigate("/bimbel-snbt-terbaik");
  };

  const goToBimbelTni = () => {
    navigate("/bimbel-tni-polri-dan-sekolah-kedinasan");
  };

  const goToBimbelOsn = () => {
    navigate("/bimbel-osn");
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
      <div className="pg-bawah">
        <footer className="bawah">
          <div className="parent-line">
            {/* <hr className="garis-end-2" /> */}
          </div>
          {/* <svg
          className="bawah-wave-svg"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 100"
          preserveAspectRatio="none"
        >
          <path
            className="bawah-wave-path"
            d="M851.8,100c125,0,288.3-45,348.2-64V0H0v44c3.7-1,7.3-1.9,11-2.9C80.7,22,151.7,10.8,223.5,6.3C276.7,2.9,330,4,383,9.8 c52.2,5.7,103.3,16.2,153.4,32.8C623.9,71.3,726.8,100,851.8,100z"
          />
        </svg> */}
          <div className="bawah-content">
            <div className="bawah-content-column">
              <div className="bawah-logo">
                <a className="bawah-logo-link" href="/">
                  <span className="hidden-link-text"></span>
                  <img
                    loading="eager"
                    className="logo-bawah"
                    src="https://mytutor.alfaprivat.com/static/media/logo%20alfa.477b83977097e28134ff.png"
                    alt="Alfa Privat - Your Trusted Partner for Quality Education"
                  />
                </a>
              </div>
              <div className="bawah-menu">
                <h2 className="bawah-menu-name">Alfa Privat</h2>
                <ul id="menu-get-started" className="bawah-menu-list">
                  <li className="menu-item menu-item-type-post_type menu-item-object-product">
                    <p className="p-address">
                      ALFA Privat adalah lembaga penyedia layanan jasa les
                      privat untuk TK, SD, SMP, SMA, UTBK SNBT, Simak UI & CBT
                      UGM • Online & Guru Datang ke Rumah. OSN, UN, AKM, Simak
                      UI, SNBT, Mahasiswa dan Karyawan untuk kurikulum Nasional
                      dan Internasional di Jabodetabek, Bandung dan Bali.
                    </p>
                    <div className="all-sosmed">
                      {/* <a
                        className="sosmed-bawah"
                        href="https://www.instagram.com/edumatrixindonesia/"
                      >
                        <img
                          className="img-sosmed"
                          src="https://cdn-web-2.ruangguru.com/landing-pages/assets/hs/1%20Homepage%20RG/Optimize%20V2/ic-ig.svg?convert=webp"
                          alt="Edumatrix Indonesia - Bimbel Terbaik Yogyakarta"
                        />
                      </a> */}
                      {/* <a className="sosmed-bawah" href="">
                      <img
                        className="img-sosmed"
                        src="https://cdn-web-2.ruangguru.com/landing-pages/assets/hs/1%20Homepage%20RG/Optimize%20V2/ic-fb.svg?convert=webp"
                        alt="Edumatrix Indonesia - Bimbel Terbaik Yogyakarta"
                      />
                    </a> */}
                      {/* <a
                        className="sosmed-bawah"
                        href="https://www.youtube.com/channel/UCK6hN90FKuBsYS2_-sCQaFw"
                      >
                        <img
                          className="img-sosmed"
                          src="https://cdn-web-2.ruangguru.com/landing-pages/assets/hs/1%20Homepage%20RG/Optimize%20V2/ic-youtube.svg?convert=webp"
                          alt="Edumatrix Indonesia - Bimbel Terbaik Yogyakarta"
                        />
                      </a>
                      <a
                        className="sosmed-bawah"
                        href="https://www.tiktok.com/@edumatrixindonesia?is_from_webapp=1&sender_device=pc"
                      >
                        <img
                          className="img-sosmed"
                          src="https://cdn-web-2.ruangguru.com/landing-pages/assets/hs/1%20Homepage%20RG/Optimize%20V2/tiktok-ic-white-40.svg?convert=webp"
                          alt="Edumatrix Indonesia - Bimbel Terbaik Yogyakarta"
                        />
                      </a> */}
                    </div>
                  </li>
                </ul>
              </div>
            </div>
            <div className="bawah-content-column">
              <div className="bawah-menu">
                <h2 className="bawah-menu-name">About Alfa Privat</h2>
                <ul id="menu-company" className="bawah-menu-list">
                  {/* <li className="menu-item menu-item-type-post_type menu-item-object-page">
                    <a className="link-footer">0856-0042-2188 (Kak Dila)</a>
                  </li>
                  <li className="menu-item menu-item-type-post_type menu-item-object-page">
                    <a className="link-footer">0857-2454-3040 (Kak Putri)</a>
                  </li> */}
                  {dataListCTABottom.map((item, index) => (
                    <li
                      className="menu-item menu-item-type-post_type menu-item-object-page"
                      key={index}>
                      <a className="link-footer" href={item.linkCTA}>
                        {item.phoneNumber} ({item.adminName})
                      </a>
                    </li>
                  ))}

                  {/* <li className="menu-item menu-item-type-post_type menu-item-object-page">
                    <a className="link-footer">0821-1317-7113 (Ms. Wulan)</a>
                  </li>
                  <li className="menu-item menu-item-type-post_type menu-item-object-page">
                    <a className="link-footer">0858-8119-9294 (Ms. Mita)</a>
                  </li>
                  <li className="menu-item menu-item-type-taxonomy menu-item-object-category">
                    <a className="link-footer">0856-9301-6883 (Ms. Aisyah)</a>
                  </li> */}

                  {/* <li className="menu-item menu-item-type-post_type menu-item-object-page">
                    <a className="link-footer">0821-7414-4728 (Kak Iva)</a>
                  </li> */}
                </ul>
              </div>
              <div className="bawah-menu">
                <h2 className="bawah-menu-name">Hot Program</h2>
                <ul id="menu-legal" className="bawah-menu-list">
                  <li className="menu-item-hot-program menu-item-type-post_type menu-item-object-page menu-item-privacy-policy menu-item-170434">
                    <a
                      onClick={() => goToBimbelSnbt()}
                      className="link-footer-hot-program">
                      Bimbel UTBK SNBT🔥
                    </a>
                  </li>
                  <br />
                  <li className="menu-item-hot-program menu-item-type-post_type menu-item-object-page">
                    <a
                      onClick={() => goToBimbelTni()}
                      className="link-footer-hot-program">
                      Les Privat TK SD SMP SMA🔥
                    </a>
                  </li>
                  <br />
                  <li className="menu-item-hot-program menu-item-type-post_type menu-item-object-page">
                    <a
                      onClick={() => goToBimbelOsn()}
                      className="link-footer-hot-program">
                      Bimbel OSN🔥
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="bawah-content-column">
              <div className="bawah-menu">
                <h2 className="bawah-menu-name">Telepon Kantor</h2>
                <ul id="menu-quick-links" className="bawah-menu-list">
                  <li className="menu-item menu-item-type-custom menu-item-object-custom">
                    <div
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-footer"
                      href="">
                      021-2761-2993
                    </div>
                  </li>
                  <li className="menu-item menu-item-type-custom menu-item-object-custom">
                    <div
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-footer"
                      href="">
                      08.30 - 17.00 WIB Senin s.d Jumat
                    </div>
                  </li>
                  <li className="menu-item menu-item-type-post_type menu-item-object-page">
                    <div className="link-footer" href="">
                      08.30 - 13.00 WIB Sabtu
                    </div>
                  </li>
                </ul>
              </div>
            </div>
            <div className="bawah-content-column">
              <div className="bawah-call-to-action">
                <h2 className="bawah-call-to-action-title">
                  {" "}
                  Konsultasi Gratis
                </h2>
                <p className="bawah-call-to-action-description">
                  {" "}
                  Punya Pertanyaan?
                </p>
                <a
                  className="bawah-call-to-action-button button"
                  href="https://api.whatsapp.com/send?phone=6285693016883&text=Hallo%20Ms.%20Aisyah%20https://alfaprivat.com,%20mohon%20info%20detailnya%20untuk%20privat%20kelas%20:%20_%20mapel%20:%20_%20kurikulum%20:%20_%20wilayah%20:%20_"
                  target="_self">
                  {" "}
                  <strong>Hubungi Kami</strong>
                </a>
              </div>
              {/* <div className="bawah-call-to-action">
              <h2 className="bawah-call-to-action-title"> Kontak Umum</h2>
              <p className="bawah-call-to-action-link-wrapper">
                {" "}
                <a
                  className="bawah-call-to-action-link"
                  href="tel:085600422188"
                  target="_self"
                >
                  {" "}
                  +62 856-0042-2188
                </a>
              </p>
            </div> */}
            </div>
          </div>
          {/* <div className="parent-line">
          <hr className="garis-end-2" />
        </div> */}
          <div className="bawah-copyright">
            <div className="bawah-copyright-wrapper">
              <p className="bawah-copyright-text">
                <div className="bawah-copyright-link" href="" target="_self">
                  ©{currentYear}. | Alfa Privat | All rights reserved.{" "}
                </div>
              </p>
            </div>
          </div>
        </footer>
      </div>
    </React.Fragment>
  );
};

export default Footer;
