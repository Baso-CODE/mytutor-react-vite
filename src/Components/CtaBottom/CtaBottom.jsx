import { ArrowUpRight, Headphones, MessageCircle } from "lucide-react";

import { ctaBottomListDummy } from "../../data/ctaBottomListDummy";

import "./CtaBottom.css";

// Static CTA Data
const ctaBottomData = {
  title: "Konsultasikan Program Belajarmu Sekarang!",
  description:
    "Dapatkan informasi lengkap mengenai program les privat, pilihan tutor, dan sistem pembelajaran bersama tim konsultan Alfa Privat.",
};

const CtaBottom = () => {
  return (
    <section className="supercontainer-cta-bottom">
      <div className="cta-bottom-inner">
        {/* HEADER */}
        <div className="cta-bottom-header">
          <div className="cta-bottom-badge">
            <Headphones size={15} />
            <span>LAYANAN KONSULTASI ALFA PRIVAT</span>
          </div>

          <h2 className="title-cta-bottom">{ctaBottomData.title}</h2>

          <p className="desk-cta-bottom">{ctaBottomData.description}</p>
        </div>

        {/* CONTACT CARDS */}
        <div className="container-cta-bottom">
          {ctaBottomListDummy.map((list) => (
            <div className="box-cta-bottom" key={list.id}>
              {/* Glass Highlight */}
              <div className="cta-bottom-glass-highlight" />

              {/* Icon */}
              <div className="cta-bottom-icon">
                <MessageCircle size={25} strokeWidth={1.8} />
              </div>

              {/* Contact Information */}
              <div className="cta-bottom-contact-info">
                <span className="cta-bottom-contact-label">
                  Konsultan Program
                </span>

                <h3 className="nama-cs">{list.adminName}</h3>

                <p className="cta-bottom-phone">{list.phoneNumber}</p>
              </div>

              {/* WhatsApp CTA */}
              <a
                className="btn-cta-bottom"
                href={list.linkCTA}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Konsultasi WhatsApp dengan ${list.adminName}`}>
                <MessageCircle size={17} />

                <span>Chat WhatsApp</span>

                <ArrowUpRight size={16} />
              </a>
            </div>
          ))}
        </div>

        {/* FOOTER NOTE */}
        <p className="cta-bottom-note">
          Pilih salah satu konsultan untuk mendapatkan informasi program belajar
          yang sesuai kebutuhanmu.
        </p>
      </div>
    </section>
  );
};

export default CtaBottom;
