import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useParams } from "react-router-dom";
import AboutUs from "../../Components/AboutUs/AboutUs";
import AlasanMemilihAlfa from "../../Components/AlasanMemilihAlfa/AlasanMemilihAlfa";
import AlurPendaftaran from "../../Components/AlurPendaftaran/AlurPendaftaran";
import Faq from "../../Components/Faq/Faq";
import FloatWa from "../../Components/FloatWa/FloatWa";
import Gallery from "../../Components/Gallery/Gallery";
import Kurikulum from "../../Components/Kurikulum/Kurikulum";
import ListSekolah from "../../Components/ListSekolah/ListSekolah";
import Mapel from "../../Components/Mapel/Mapel";
import Navbar from "../../Components/Navbar/Navbar";
import SistemBelajar from "../../Components/SistemBelajar/SistemBelajar";
import SlideLogoSekolah from "../../Components/SlideLogoSekolah/SlideLogoSekolah";
import Statistik from "../../Components/Statistik/Statistik";
import Testimoni from "../../Components/Testimoni/Testimoni";
import Tutor from "../../Components/Tutor/Tutor";
import { getDataJumbotronKota } from "../../Request/Jumbotron/JumbotronKota/getDataJumbotronKota.request";

import CtaBottom from "../../Components/CtaBottom/CtaBottom";
import Keunggulan from "../../Components/Keunggulan/Keunggulan";
import Loading from "../../Components/Loading/Loading";
import NewFooter from "../../Components/NewFooter/NewFooter";
import ProgramBelajar from "../../Components/ProgramBelajar/ProgramBelajar";
import Promo from "../../Components/Promo/Promo";
import SuccessStory from "../../Components/SuccessStory/SuccessStory";
import WhenWeNeedTeacher from "../../Components/WhenWeNeedTeacher/WhenWeNeedTeacher";
import { selectContactCsData } from "../../lib/features/contactCsSlice";
import formatSlugToTitle from "../../lib/FormatSliceSlug";
import { useAppSelector } from "../../lib/hooks";
import { getDataJumbotronKotaChild } from "../../Request/Jumbotron/JumbotronKota/getDataJumbotronKotaChild.request";
import "./HalamanKota.css";

const HalamanKota = () => {
  const { kotaSlug } = useParams();
  const [dataJumbotronKota, setDataJumbotronKota] = useState(null);
  const [dataChildJumbotronKota, setDataChildJumbotronKota] = useState(null);
  const contactData = useAppSelector(selectContactCsData);
  const finalUrl = contactData?.linkCTA;

  useEffect(() => {
    const fetchData = async () => {
      try {
        // JUMBOTRON KOTA
        const result = await getDataJumbotronKota();
        setDataJumbotronKota(result.data[0]);

        // JUMBOTRON KOTA CHILD
        const response = await getDataJumbotronKotaChild(kotaSlug);
        setDataChildJumbotronKota(response.data);
      } catch (error) {
        console.error("❌ Gagal fetch data:", error);
      }
    };

    fetchData();
  }, [kotaSlug]);

  if (!dataJumbotronKota || !dataChildJumbotronKota) {
    return <Loading />;
  }
  const formattedKota = formatSlugToTitle(kotaSlug);
  return (
    <React.Fragment>
      <Helmet>
        {/* Title Tag: Maksimal 60 Karakter untuk hasil terbaik */}
        <title>{`Les Privat ${formattedKota} No. 1: Guru ke Rumah & Online (Semua Mapel)`}</title>

        <meta charSet="utf-8" />
        <meta
          name="description"
          content={`Layanan Les Privat ${formattedKota} terlengkap untuk TK, SD, SMP, SMA, Mahasiswa & Umum. Spesialis persiapan OSN, TKA, UTBK SNBT, SIMAK UI, hingga CBT UGM. Guru profesional dari PTN ternama siap datang ke rumah atau via online!`}
        />
        <meta
          name="keywords"
          content={`Alfa Privat ${formattedKota}, Les Privat TK SD SMP SMA ${formattedKota}, Bimbel UTBK SNBT ${formattedKota}, Persiapan SIMAK UI & CBT UGM, Guru Privat OSN, Kursus Bahasa & Umum ${formattedKota}`}
        />
        <meta name="author" content="Bimbel Alfa Privat" />

        {/* Open Graph / Facebook */}
        <meta
          property="og:title"
          content={`Les Privat Terbaik di ${formattedKota} - Semua Jenjang & Mata Pelajaran`}
        />
        <meta
          property="og:description"
          content={`Tingkatkan prestasi dengan guru privat berkualitas di ${formattedKota}. Melayani program TK sampai persiapan masuk PTN (UTBK, SIMAK UI, CBT UGM).`}
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:image"
          content={
            dataJumbotronKota?.image_url ||
            "https://mytutor.alfaprivat.com/images/model_Kota.webp"
          }
        />
        <meta
          property="og:url"
          content={`https://mytutor.alfaprivat.com/les-privat/${kotaSlug}`}
        />

        {/* Canonical: Penting untuk menghindari duplicate content */}
        <link
          rel="canonical"
          href={`https://mytutor.alfaprivat.com/les-privat/${kotaSlug}`}
        />

        {/* 2. Tambahan: JSON-LD Structured Data (Kunci Halaman 1) */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: `Alfa Privat ${formattedKota}`,
            image: "https://mytutor.alfaprivat.com/images/logo.png",
            description: `Layanan les privat terbaik di ${formattedKota} untuk semua jenjang pendidikan.`,
            address: {
              "@type": "PostalAddress",
              addressLocality: formattedKota,
              addressRegion: "Indonesia",
            },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "150",
            },
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Program Les Privat",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Les Privat TK & SD",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Les Privat SMP & SMA",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Persiapan OSN & TKA",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Sukses UTBK SNBT, SIMAK UI & CBT UGM",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Les Privat Mahasiswa & Umum",
                  },
                },
              ],
            },
          })}
        </script>
      </Helmet>
      <Navbar />
      <div className="container-jumbotron-kota">
        <div className="text-jumbotron-kota">
          <h1 className="title-jumbotron-kota">
            {dataChildJumbotronKota.title}
          </h1>
          <p className="desk-jumbotron-kota">
            {dataChildJumbotronKota.description}
          </p>
          <a href={finalUrl} className="btn-jumbotron">
            {dataJumbotronKota.button_text}
          </a>
        </div>
        <img
          loading="eager"
          src={dataJumbotronKota.url_image}
          alt={`Guru Les Privat Terbaik di ${formattedKota} untuk Semua Jenjang Pendidikan. Belajar Lebih Efektif dengan Tutor Profesional dari Alfa Privat.`}
          className="model-jumbotron-kota"
        />
      </div>
      <div className="bar-jumbotron-kota"></div>
      <Statistik />
      <SlideLogoSekolah />
      <AboutUs />
      <WhenWeNeedTeacher />
      <SistemBelajar />
      <ProgramBelajar />
      <Keunggulan />
      <ListSekolah />
      <Kurikulum />
      <Mapel />
      <AlasanMemilihAlfa />
      <Tutor />
      <FloatWa />
      <SuccessStory />
      <Testimoni />
      <Gallery />
      <AlurPendaftaran />
      <Faq />
      <Promo />
      <CtaBottom />
      <NewFooter />
    </React.Fragment>
  );
};

export default HalamanKota;
