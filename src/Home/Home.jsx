import { lazy, Suspense, useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";

// ✅ Above the fold — import biasa, harus langsung tampil
import FloatWa from "../Components/FloatWa/FloatWa";
import Jumbotron from "../Components/Jumbotron/Jumbotron";
import Navbar from "../Components/Navbar/Navbar.jsx";
import Statistik from "../Components/Statistik/Statistik";

// ✅ Below the fold — lazy load, didownload saat user scroll
const SlideLogoSekolah = lazy(
  () => import("../Components/SlideLogoSekolah/SlideLogoSekolah"),
);
const AboutUs = lazy(() => import("../Components/AboutUs/AboutUs"));
const WhenWeNeedTeacher = lazy(
  () => import("../Components/WhenWeNeedTeacher/WhenWeNeedTeacher"),
);
const SistemBelajar = lazy(
  () => import("../Components/SistemBelajar/SistemBelajar"),
);
const ProgramBelajar = lazy(
  () => import("../Components/ProgramBelajar/ProgramBelajar"),
);
const Keunggulan = lazy(() => import("../Components/Keunggulan/Keunggulan"));
const ListSekolah = lazy(() => import("../Components/ListSekolah/ListSekolah"));
const Kurikulum = lazy(() => import("../Components/Kurikulum/Kurikulum"));
const Mapel = lazy(() => import("../Components/Mapel/Mapel"));
const AlasanMemilihAlfa = lazy(
  () => import("../Components/AlasanMemilihAlfa/AlasanMemilihAlfa"),
);
const Tutor = lazy(() => import("../Components/Tutor/Tutor"));
const SuccessStory = lazy(
  () => import("../Components/SuccessStory/SuccessStory"),
);
const Testimoni = lazy(() => import("../Components/Testimoni/Testimoni"));
const Gallery = lazy(() => import("../Components/Gallery/Gallery"));
const AlurPendaftaran = lazy(
  () => import("../Components/AlurPendaftaran/AlurPendaftaran"),
);
const Faq = lazy(() => import("../Components/Faq/Faq"));
const Promo = lazy(() => import("../Components/Promo/Promo"));
const CtaBottom = lazy(() => import("../Components/CtaBottom/CtaBottom"));
const NewFooter = lazy(() => import("../Components/NewFooter/NewFooter"));

import TestimoniOrtuSiswa from "../Components/TestimoniOrtuSiswa/TestimoniOrtuSiswa.jsx";
import { getDataJumbotron } from "../Request/Jumbotron/JumbotronUtama/getDataJumbotronUtama.request.js";

// Loading fallback ringan
const SectionLoader = () => (
  <div
    style={{
      height: "200px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}>
    <span style={{ color: "#aaa", fontSize: "14px" }}>Memuat...</span>
  </div>
);

const Home = () => {
  const [dataJumbotron, setDataJumbotron] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getDataJumbotron();
        setDataJumbotron(result?.data[0]);
      } catch (error) {
        console.error("❌ Gagal fetch data:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <>
      <Helmet>
        <title>
          Les Privat TK SD SMP SMA OSN UTBK SNBT SIMAK UI CBT UGM Mahasiswa, Les
          Online & Guru Datang ke Rumah
        </title>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta
          name="description"
          content="Bimbel Les Privat Alfa Privat Les Privat terbaik untuk TK, SD, SMP, SMA, OSN, UTBK, SNBT, SIMAK UI, UTUL UGM, SBMPTN, CPNS, dan Mahasiswa. Guru les privat dari UI, ITB, UGM & PTN Terbaik, tersedia les online atau les privat ke rumah."
        />
        <meta
          name="keywords"
          content="Les Privat, Les Privat TK, Les Privat SD, Les Privat SMP, Les Privat SMA, UTBK, SNBT, SIMAK UI, SBMPTN, Ujian Mandiri, UTUL UGM, UNPAD, UNAIR, UI, ITB, Les Online, Bimbel Terbaik, Guru Privat, Les Privat Online, Guru Datang ke Rumah"
        />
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
        <link rel="canonical" href="https://mytutor.alfaprivat.com/" />
      </Helmet>
      {/* Above the fold — langsung render, tidak perlu Suspense */}
      <Navbar />
      <FloatWa />
      {/* Below the fold — wrapped Suspense */}
      <main>
        <Jumbotron dataJumbotron={dataJumbotron} />
        <Suspense fallback={<SectionLoader />}>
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
          <SuccessStory />
          <Testimoni />
          <TestimoniOrtuSiswa />
          <Gallery />
          <AlurPendaftaran />
          <Faq />
          <Promo />
          <CtaBottom />
        </Suspense>
      </main>
      <Suspense fallback={<SectionLoader />}>
        <NewFooter />
      </Suspense>
    </>
  );
};

export default Home;
