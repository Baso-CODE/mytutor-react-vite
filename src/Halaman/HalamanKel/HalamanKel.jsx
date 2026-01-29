import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useParams } from "react-router-dom";
import AboutUs from "../../Components/AboutUs/AboutUs";
import AlasanMemilihAlfa from "../../Components/AlasanMemilihAlfa/AlasanMemilihAlfa";
import AlurPendaftaran from "../../Components/AlurPendaftaran/AlurPendaftaran";
import CtaBottom from "../../Components/CtaBottom/CtaBottom";
import Faq from "../../Components/Faq/Faq";
import FloatWa from "../../Components/FloatWa/FloatWa";
import Gallery from "../../Components/Gallery/Gallery";
import Keunggulan from "../../Components/Keunggulan/Keunggulan";
import Kurikulum from "../../Components/Kurikulum/Kurikulum";
import ListSekolah from "../../Components/ListSekolah/ListSekolah";
import Loading from "../../Components/Loading/Loading";
import Mapel from "../../Components/Mapel/Mapel";
import Navbar from "../../Components/Navbar/Navbar";
import NewFooter from "../../Components/NewFooter/NewFooter";
import ProgramBelajar from "../../Components/ProgramBelajar/ProgramBelajar";
import Promo from "../../Components/Promo/Promo";
import SistemBelajar from "../../Components/SistemBelajar/SistemBelajar";
import SlideLogoSekolah from "../../Components/SlideLogoSekolah/SlideLogoSekolah";
import Statistik from "../../Components/Statistik/Statistik";
import SuccessStory from "../../Components/SuccessStory/SuccessStory";
import Testimoni from "../../Components/Testimoni/Testimoni";
import Tutor from "../../Components/Tutor/Tutor";
import WhenWeNeedTeacher from "../../Components/WhenWeNeedTeacher/WhenWeNeedTeacher";
import { selectContactCsData } from "../../lib/features/contactCsSlice";
import formatSlugToTitle from "../../lib/FormatSliceSlug";
import { useAppSelector } from "../../lib/hooks";
import { getDataJumbotronKelurahan } from "../../Request/Jumbotron/JumbotronKelurahan/getDataJumbotronKelurahan.request";
import { getDataJumbotronKelurahanChild } from "../../Request/Jumbotron/JumbotronKelurahan/getDataJumbotronKelurahanChild.request";

const HalamanKel = () => {
  const { kelurahanSlug } = useParams();
  const [dataJumbotronKelurahan, setDataJumbotronKelurahan] = useState(null);
  const [dataChildJumbotronKelurahan, setDataChildJumbotronKelurahan] =
    useState(null);
  const contactData = useAppSelector(selectContactCsData);
  const finalUrl = contactData?.linkCTA;

  useEffect(() => {
    const fetchData = async () => {
      try {
        // JUMBOTRON KELURAHAN
        const result = await getDataJumbotronKelurahan();
        setDataJumbotronKelurahan(result.data[0]);

        // JUMBOTRON KELURAHAN CHILD
        const response = await getDataJumbotronKelurahanChild(kelurahanSlug);
        setDataChildJumbotronKelurahan(response.data);
      } catch (error) {
        console.error("❌ Gagal fetch data:", error);
      }
    };

    fetchData();
  }, [kelurahanSlug]);

  if (!dataJumbotronKelurahan || !dataChildJumbotronKelurahan) {
    return <Loading />;
  }
  const formattedKelurahanName = formatSlugToTitle(kelurahanSlug);
  return (
    <React.Fragment>
      <Helmet>
        <title>{`Les Privat ${formattedKelurahanName} TK SD SMP SMA OSN UTBK SNBT SIMAK UI CBT UGM Mahasiswa, Privat Online & Guru ke Rumah #1`}</title>
        <meta charSet="utf-8" />
        <meta
          name="description"
          content={`Bimbel Les Privat ${formattedKelurahanName} TK SD SMP SMA OSN UTBK SNBT SIMAK UI CBT UGM Mahasiswa TNI POLRI CPNS, Guru Privat dari UI UGM ITB dan PTN #1 Semua Mapel`}
        />
        <meta
          name="keywords"
          content={`Alfa Privat ${formattedKelurahanName}, Les Privat ${formattedKelurahanName}, Bimbel terbaik ${formattedKelurahanName}, Guru les privat ${formattedKelurahanName}, Bimbingan belajar ${formattedKelurahanName}, Les online ${formattedKelurahanName}, Les privat SD SMP SMA ${formattedKelurahanName}`}
        />
        <meta name="author" content="Bimbel Alfa Privat" />

        {/* Open Graph Meta Tags for Social Media Sharing */}
        <meta
          property="og:title"
          content={`Les Privat ${formattedKelurahanName} TK SD SMP SMA OSN UTBK SNBT SIMAK UI CBT UGM Mahasiswa, Privat Online & Guru ke Rumah #1`}
        />

        <meta
          property="og:description"
          content={`Bimbel Les Privat ${formattedKelurahanName} TK SD SMP SMA OSN UTBK SNBT SIMAK UI CBT UGM Mahasiswa TNI POLRI CPNS, Guru Privat dari UI UGM ITB dan PTN #1 Semua Mapel`}
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:image"
          content={
            dataJumbotronKelurahan
              ? dataJumbotronKelurahan.image_url
              : "https://mytutor.alfaprivat.com/images/model_Kecamatan.webp"
          }
        />
        <meta
          property="og:url"
          content={`https://mytutor.alfaprivat.com/bimbel-di/${kelurahanSlug}`}
        />

        {/* Twitter Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content={`Les Privat ${formattedKelurahanName} TK SD SMP SMA OSN UTBK SNBT SIMAK UI CBT UGM Mahasiswa, Privat Online & Guru ke Rumah #1`}
        />
        <meta
          name="twitter:description"
          content={`Bimbel Les Privat ${formattedKelurahanName} TK SD SMP SMA OSN UTBK SNBT SIMAK UI CBT UGM Mahasiswa TNI POLRI CPNS, Guru Privat dari UI UGM ITB dan PTN #1 Semua Mapel`}
        />
        <meta
          name="twitter:image"
          content="https://mytutor.alfaprivat.com/images/model_Kecamatan.webp"
        />
        {/* Canonical URL */}
        <link
          rel="canonical"
          href={`https://mytutor.alfaprivat.com/bimbel-di/${kelurahanSlug}`}
        />
      </Helmet>
      <Navbar />
      <div className="container-jumbotron-kota">
        <div className="text-jumbotron-kota">
          <h1 className="title-jumbotron-kota">
            {dataChildJumbotronKelurahan.title}
          </h1>
          <p className="desk-jumbotron-kota">
            {dataChildJumbotronKelurahan.description}
          </p>
          <a href={finalUrl} className="btn-jumbotron">
            {dataJumbotronKelurahan.button_text}
          </a>
        </div>
        <img
          loading="eager"
          src={dataJumbotronKelurahan.url_image}
          alt={`Guru Les Privat Profesional di ${formattedKelurahanName} untuk TK, SD, SMP, SMA, dan Mahasiswa. Belajar Lebih Mudah dengan Guru Terbaik dari Alfa Privat.`}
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

export default HalamanKel;
