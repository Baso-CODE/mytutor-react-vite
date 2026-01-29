import { useEffect, useState } from "react";
import "./NewFooter.css";
import { getDataListCTAFooter } from "../../Request/FooterCTA/getDataListFooterCTA.request";
import { selectContactCsData } from "../../lib/features/contactCsSlice";
import { useAppSelector } from "../../lib/hooks";
import { Link } from "react-router-dom";
const NewFooter = () => {
  const [dataListCTABottom, setDataListCTABottom] = useState([]);

  const contactData = useAppSelector(selectContactCsData);
  const finalUrl = contactData?.linkCTA;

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
    <footer className="new__footer-section">
      <div className="new__footer-container">
        {/* Kolom 1: About Alfa Privat */}
        <div className="new__footer-column about-alfa">
          <h3 className="new__footer-heading">About Alfa Privat</h3>
          <p>
            ALFA Privat adalah lembaga penyedia layanan jasa les privat untuk
            TK, SD, SMP, SMA, OSN, TKA, UTBK SNBT, Simak UI, CBT UGM, Mahasiswa
            dan Karyawan dengan kurikulum Nasional & Internasional.
          </p>
          <p>
            Jabodetabek meliputi Jakarta, Bogor, Depok, Tangerang, Tangerang
            Selatan dan Bekasi. Menyediakan Program Les Privat Offline (guru les
            datang ke rumah) dan Les Privat Online Seluruh Indonesia dengan
            spesialisasi pengajaran berdasarkan keahlian tutor.
          </p>
        </div>

        {/* Kolom 2: Alamat Kantor & Konsultasi Program */}
        <div className="new__footer-column contact-info">
          <h3 className="new__footer-heading">Alamat Kantor</h3>
          <p>
            Jl. Komjen. Pol. M. Jasin No.12, Graha Nayfos, Tugu, Kec. Cimanggis,
            Kota Depok, Jawa Barat 16451
          </p>
          <h3 className="new__footer-heading">Konsultasi Program</h3>
          {dataListCTABottom?.map((item) => (
            <Link key={item.id} to={item.linkCTA}>
              <p className="new__footer-p">
                {item.adminName} {item.phoneNumber} (CALL/WA)
              </p>
            </Link>
          ))}
        </div>

        {/* Kolom 3: Program Unggulan */}
        <div className="new__footer-column featured-programs">
          <h3 className="new__footer-heading">Program Unggulan</h3>
          <ul>
            <li>Les Privat Akademik SD, SMP, SMA</li>
            <li>Les Privat OSN SD, SMP, SMA</li>
            <li>Les Privat Masuk PTN & Kedokteran</li>
          </ul>
        </div>

        {/* Kolom 4: Gambar Promo/Logo Alfa Privat */}
        <div className="new__footer-column promo-image-column">
          <Link to={finalUrl} target="_blank">
            <img
              src="/images/image-cta-footer.jpeg"
              alt="Promo Alfa Privat - Ayo, daftar dan bergabung belajar di ALFA PRIVAT!"
              className="new__footer-promo-image"
              loading="lazy"
            />
          </Link>
        </div>
      </div>

      {/* Bagian Bawah Footer (Copyright) */}
      <div className="new__footer-bottom">
        <div className="new__footer-dots">
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
          <span>.</span>
        </div>
        <p className="new__footer-copyright">
          &copy; {new Date().getFullYear()} Alfa Privat. All Rights Reserved
        </p>
      </div>
    </footer>
  );
};

export default NewFooter;
