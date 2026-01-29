import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import AboutUs from "../Components/AboutUs/AboutUs";
import AlasanMemilihAlfa from "../Components/AlasanMemilihAlfa/AlasanMemilihAlfa";
import AlurPendaftaran from "../Components/AlurPendaftaran/AlurPendaftaran";
import CtaBottom from "../Components/CtaBottom/CtaBottom.jsx";
import Faq from "../Components/Faq/Faq";
import FloatWa from "../Components/FloatWa/FloatWa";
import Gallery from "../Components/Gallery/Gallery.jsx";
import Jumbotron from "../Components/Jumbotron/Jumbotron";
import Keunggulan from "../Components/Keunggulan/Keunggulan.jsx";
import Kurikulum from "../Components/Kurikulum/Kurikulum.jsx";
import ListSekolah from "../Components/ListSekolah/ListSekolah.jsx";
import Loading from "../Components/Loading/Loading.jsx";
import Mapel from "../Components/Mapel/Mapel.jsx";
import Navbar from "../Components/Navbar/Navbar";
import NewFooter from "../Components/NewFooter/NewFooter.jsx";
import ProgramBelajar from "../Components/ProgramBelajar/ProgramBelajar.jsx";
import Promo from "../Components/Promo/Promo.jsx";
import SistemBelajar from "../Components/SistemBelajar/SistemBelajar";
import SlideLogoSekolah from "../Components/SlideLogoSekolah/SlideLogoSekolah";
import Statistik from "../Components/Statistik/Statistik";
import SuccessStory from "../Components/SuccessStory/SuccessStory.jsx";
import Testimoni from "../Components/Testimoni/Testimoni.jsx";
import Tutor from "../Components/Tutor/Tutor";
import WhenWeNeedTeacher from "../Components/WhenWeNeedTeacher/WhenWeNeedTeacher.jsx";
import { getDataJumbotron } from "../Request/Jumbotron/JumbotronUtama/getDataJumbotronUtama.request.js";

const Home = () => {
  const [dataJumbotron, setDataJumbotron] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getDataJumbotron();
        setDataJumbotron(result.data[0]);
      } catch (error) {
        console.error("❌ Gagal fetch data:", error);
      }
    };
    fetchData();
  }, []);

  if (!dataJumbotron) {
    return <Loading />;
  }
  return (
    <React.Fragment>
      {/* SEO META TAGS */}
      <Helmet>
        {/* Basic Meta Tags */}
        <title>
          Les Privat TK SD SMP SMA OSN UTBK SNBT SIMAK UI CBT UGM Mahasiswa, Les
          Online & Guru Datang ke Rumah
        </title>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />

        {/* Meta Description & Keywords */}
        <meta
          name="description"
          content="Bimbel Les Privat Alfa Privat Les Privat terbaik untuk TK, SD, SMP, SMA, OSN, UTBK, SNBT, SIMAK UI, UTUL UGM, SBMPTN, CPNS, dan Mahasiswa. Guru les privat dari UI, ITB, UGM & PTN Terbaik, tersedia les online atau les privat ke rumah."
        />
        <meta
          name="keywords"
          content="Les Privat, Les Privat TK, Les Privat SD, Les Privat SMP, Les Privat SMA, UTBK, SNBT, SIMAK UI, SBMPTN, Ujian Mandiri, UTUL UGM, UNPAD, UNAIR, UI, ITB, Les Online, Bimbel Terbaik, Guru Privat, Les Privat Online, Guru Datang ke Rumah"
        />

        {/* Open Graph Meta Tags */}
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="Les Privat Alfa Privat UTBK SNBT SIMAK UI Terbaik, Guru Profesional & Terjangkau"
        />
        <meta
          property="og:description"
          content="Bergabung dengan les privat Alfa Privat terbaik untuk UTBK SNBT, SIMAK UI, UTUL UGM, SBMPTN. Guru berpengalaman dari UI, ITB, UGM, dan PTN favorit."
        />
        <meta
          property="og:image"
          content="https://mytutor.alfaprivat.com/images/model_jumbotro.webp"
        />
        <meta property="og:url" content="https://mytutor.alfaprivat.com/" />
        <meta property="og:site_name" content="Bimbel Alfa Privat" />
        <meta property="og:locale" content="id_ID" />

        {/* Twitter Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Les Privat Alfa Privat Bimbel Terbaik untuk UTBK, SNBT, SIMAK UI & Ujian Mandiri"
        />
        <meta
          name="twitter:description"
          content="Les Privat Intensif untuk UTBK SNBT, SIMAK UI, UTUL UGM, SBMPTN, dan bimbingan belajar lainnya dengan guru privat terbaik dari UI, ITB, UGM & PTN favorit."
        />
        <meta
          name="twitter:image"
          content="https://mytutor.alfaprivat.com/images/model_jumbotro.webp"
        />
        <meta name="twitter:site" content="@alfaprivat" />

        {/* Canonical URL */}
        <link rel="canonical" href="https://mytutor.alfaprivat.com/" />
      </Helmet>
      <Navbar />
      <Jumbotron dataJumbotron={dataJumbotron} />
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

export default Home;
