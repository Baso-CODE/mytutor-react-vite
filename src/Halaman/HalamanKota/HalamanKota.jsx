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
        <title>{`Les Privat Alfa Privat di ${formattedKota} Guru Les Privat ke Rumah & Online`}</title>
        <meta charSet="utf-8" />
        <meta
          name="description"
          content={`Alfa Privat menghadirkan layanan les privat terbaik di ${formattedKota}. Dibimbing oleh guru berkualitas dari UI, UGM, ITB, dan PTN terbaik lainnya! Tersedia untuk semua jenjang: TK, SD, SMP, SMA, OSN, UTBK, SIMAK UI, dan CPNS.`}
        />
        <meta
          name="keywords"
          content={`Alfa Privat ${formattedKota}, Les Privat ${formattedKota}, Bimbel terbaik ${formattedKota}, Guru les privat ${formattedKota}, Bimbingan belajar ${formattedKota}, Les online ${formattedKota}, Les privat SD SMP SMA ${formattedKota}`}
        />
        <meta name="author" content="Bimbel Alfa Privat" />

        {/* Open Graph Meta Tags for Social Media Sharing */}
        <meta
          property="og:title"
          content={`Les Privat ${formattedKota} Alfa Privat, Bimbel Terbaik untuk TK SD SMP SMA UTBK SNBT`}
        />
        <meta
          property="og:description"
          content={`Daftar les privat terbaik di ${formattedKota} bersama Alfa Privat. Les privat untuk TK SD SMP SMA OSN UTBK SNBT SIMAK UI dengan tutor berkualitas dari UI, ITB, UGM, dan PTN favorit!`}
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:image"
          content={
            dataJumbotronKota
              ? dataJumbotronKota.image_url
              : "https://mytutor.alfaprivat.com/images/model_Kota.webp"
          }
        />
        <meta
          property="og:url"
          content={`https://mytutor.alfaprivat.com/les-privat/${kotaSlug}`}
        />

        {/* Twitter Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content={`Les Privat ${formattedKota} Alfa Privat, Bimbel Terbaik untuk Semua Jenjang`}
        />
        <meta
          name="twitter:description"
          content={`Les Privat ${formattedKota} oleh Alfa Privat! Bimbel terbaik untuk semua jenjang pendidikan, dari TK, SD, SMP, SMA, hingga mahasiswa & CPNS. Tutor dari UI, UGM, ITB & PTN Favorit!`}
        />
        <meta
          name="twitter:image"
          content="https://mytutor.alfaprivat.com/images/model_Kota.webp"
        />

        {/* Canonical URL */}
        <link
          rel="canonical"
          href={`https://mytutor.alfaprivat.com/les-privat/${kotaSlug}`}
        />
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
