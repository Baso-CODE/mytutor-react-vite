import {
  ArrowUpRight,
  Award,
  BookOpen,
  ExternalLink,
  GraduationCap,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";

import { ctaBottomListDummy } from "../../data/ctaBottomListDummy";

import useRotatingContacts from "../../lib/useRotatingContacts";
import "./NewFooter.css";

const OFFICE_ADDRESS =
  "Jl. Komjen. Pol. M. Jasin No.12, Graha Nayfos, Tugu, Kec. Cimanggis, Kota Depok, Jawa Barat 16451";

const GOOGLE_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  OFFICE_ADDRESS,
)}`;

const featuredPrograms = [
  {
    id: 1,
    icon: BookOpen,
    title: "Les Privat Akademik",
    description: "SD, SMP, dan SMA",
  },
  {
    id: 2,
    icon: Award,
    title: "Les Privat Olimpiade",
    description: "OSN SD, SMP, dan SMA",
  },
  {
    id: 3,
    icon: GraduationCap,
    title: "Persiapan Masuk PTN",
    description: "UTBK SNBT & Kedokteran",
  },
];

const NewFooter = () => {
  const { rotatedContacts, isReady } = useRotatingContacts(ctaBottomListDummy);

  const activeCs = isReady ? rotatedContacts[0] : null;

  const finalUrl = activeCs?.linkCTA;

  return (
    <footer className="new__footer-section">
      {/* MAIN FOOTER */}
      <div className="new__footer-container">
        {/* ABOUT ALFA */}
        <div className="new__footer-column about-alfa">
          <div className="new__footer-section-label">TENTANG KAMI</div>

          <h3 className="new__footer-heading">About Alfa Privat</h3>

          <p className="new__footer-description">
            <strong>ALFA Privat</strong> adalah lembaga penyedia layanan les
            privat untuk TK, SD, SMP, SMA, OSN, TKA, UTBK SNBT, SIMAK UI, CBT
            UGM, mahasiswa, dan karyawan dengan kurikulum nasional maupun
            internasional.
          </p>

          <p className="new__footer-description">
            Kami melayani les privat offline dengan tutor datang ke rumah di
            wilayah Jabodetabek serta les privat online untuk seluruh Indonesia.
          </p>

          <div className="new__footer-about-badge">
            <GraduationCap size={17} strokeWidth={2} />
            <span>Belajar Lebih Nyaman Bersama Alfa</span>
          </div>
        </div>

        {/* CONTACT & ADDRESS */}
        <div className="new__footer-column contact-info">
          <div className="new__footer-section-label">HUBUNGI KAMI</div>

          <h3 className="new__footer-heading">Alamat Kantor</h3>

          <div className="new__footer-address">
            <div className="new__footer-address-icon">
              <MapPin size={19} strokeWidth={2} />
            </div>

            <div className="new__footer-address-content">
              <span className="new__footer-address-title">
                Kantor Alfa Privat
              </span>

              <address>{OFFICE_ADDRESS}</address>

              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="new__footer-maps-link">
                <Navigation size={14} />
                <span>Lihat di Google Maps</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>

          {/* CONTACT CS */}
          <div className="new__footer-contact-section">
            <h3 className="new__footer-heading">Konsultasi Program</h3>

            <p className="new__footer-contact-subtitle">
              Konsultasikan kebutuhan belajar Anda.
            </p>

            <div className="new__footer-contact-list">
              {isReady &&
                rotatedContacts.map((item) => (
                  <a
                    key={item.id}
                    href={item.linkCTA}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="new__footer-contact-item"
                    aria-label={`Hubungi ${item.adminName} melalui WhatsApp`}>
                    <span className="new__footer-contact-icon">
                      <MessageCircle size={17} strokeWidth={2} />
                    </span>

                    <span className="new__footer-contact-detail">
                      <span className="new__footer-contact-name">
                        {item.adminName}
                      </span>

                      <span className="new__footer-contact-phone">
                        {item.phoneNumber}
                      </span>
                    </span>

                    <ArrowUpRight
                      size={16}
                      className="new__footer-contact-arrow"
                    />
                  </a>
                ))}
            </div>
          </div>
        </div>

        {/* FEATURED PROGRAMS */}
        <div className="new__footer-column featured-programs">
          <div className="new__footer-section-label">PROGRAM BELAJAR</div>

          <h3 className="new__footer-heading">Program Unggulan</h3>

          <p className="new__footer-program-description">
            Pilihan program belajar sesuai kebutuhan dan jenjang pendidikan.
          </p>

          <div className="new__footer-program-list">
            {featuredPrograms.map((program) => {
              const Icon = program.icon;

              return (
                <div key={program.id} className="new__footer-program-item">
                  <span className="new__footer-program-icon">
                    <Icon size={18} strokeWidth={2} />
                  </span>

                  <div className="new__footer-program-content">
                    <span className="new__footer-program-title">
                      {program.title}
                    </span>

                    <span className="new__footer-program-subtitle">
                      {program.description}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* PROMO IMAGE */}

        {/* PROMO IMAGE */}
        <div className="new__footer-column promo-image-column">
          <div className="new__footer-section-label">MULAI BELAJAR</div>

          <h3 className="new__footer-heading">Wujudkan Target Belajarmu</h3>

          <p className="new__footer-promo-description">
            Mulai perjalanan belajar bersama tutor pilihan Alfa Privat.
          </p>

          {/* PROMO IMAGE CTA */}
          {finalUrl ? (
            <a
              href={finalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="new__footer-promo-link"
              aria-label={`Konsultasi program Alfa Privat dengan ${activeCs.adminName}`}>
              <img
                src="/images/image-cta-footer.webp"
                alt="Promo Alfa Privat - Ayo daftar dan bergabung belajar di Alfa Privat"
                className="new__footer-promo-image"
                loading="lazy"
              />

              <div className="new__footer-promo-overlay">
                <span>Konsultasi Sekarang</span>
                <ArrowUpRight size={17} />
              </div>
            </a>
          ) : (
            <div className="new__footer-promo-link" aria-busy={!isReady}>
              <img
                src="/images/image-cta-footer.webp"
                alt="Promo Alfa Privat"
                className="new__footer-promo-image"
                loading="lazy"
              />
            </div>
          )}

          {/* MAIN CONSULTATION CTA */}
          {finalUrl ? (
            <a
              href={finalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="new__footer-main-cta"
              aria-label={`Hubungi ${activeCs.adminName} melalui WhatsApp`}>
              <Phone size={17} />
              <span>Hubungi Konsultan</span>
              <ArrowUpRight size={16} />
            </a>
          ) : (
            <div
              className="new__footer-main-cta"
              aria-disabled="true"
              aria-busy={!isReady}>
              <Phone size={17} />
              <span>Memuat Konsultan...</span>
            </div>
          )}
        </div>
      </div>

      {/* FOOTER BOTTOM */}
      <div className="new__footer-bottom">
        <div className="new__footer-bottom-container">
          <p className="new__footer-copyright">
            © {new Date().getFullYear()} <strong>Alfa Privat.</strong> All
            Rights Reserved.
          </p>

          <p className="new__footer-bottom-tagline">
            Solusi Les Privat Berkualitas untuk Masa Depan
          </p>
        </div>
      </div>
    </footer>
  );
};

export default NewFooter;
