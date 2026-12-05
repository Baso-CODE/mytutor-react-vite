import { lazy, Suspense, useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useParams } from "react-router-dom";
import "./HalamanKel.css";

// ✅ Above the fold — import biasa
import FloatWa from "../../Components/FloatWa/FloatWa";
import Navbar from "../../Components/Navbar/Navbar";
import Statistik from "../../Components/Statistik/Statistik";

// ✅ Below the fold — lazy load
const SlideLogoSekolah = lazy(
  () => import("../../Components/SlideLogoSekolah/SlideLogoSekolah"),
);
const AboutUs = lazy(() => import("../../Components/AboutUs/AboutUs"));
const WhenWeNeedTeacher = lazy(
  () => import("../../Components/WhenWeNeedTeacher/WhenWeNeedTeacher"),
);
const SistemBelajar = lazy(
  () => import("../../Components/SistemBelajar/SistemBelajar"),
);
const ProgramBelajar = lazy(
  () => import("../../Components/ProgramBelajar/ProgramBelajar"),
);
const Keunggulan = lazy(() => import("../../Components/Keunggulan/Keunggulan"));
const ListSekolah = lazy(
  () => import("../../Components/ListSekolah/ListSekolah"),
);
const Kurikulum = lazy(() => import("../../Components/Kurikulum/Kurikulum"));
const Mapel = lazy(() => import("../../Components/Mapel/Mapel"));
const AlasanMemilihAlfa = lazy(
  () => import("../../Components/AlasanMemilihAlfa/AlasanMemilihAlfa"),
);
const Tutor = lazy(() => import("../../Components/Tutor/Tutor"));
const SuccessStory = lazy(
  () => import("../../Components/SuccessStory/SuccessStory"),
);
const Testimoni = lazy(() => import("../../Components/Testimoni/Testimoni"));
const Gallery = lazy(() => import("../../Components/Gallery/Gallery"));
const AlurPendaftaran = lazy(
  () => import("../../Components/AlurPendaftaran/AlurPendaftaran"),
);
const Faq = lazy(() => import("../../Components/Faq/Faq"));
const Promo = lazy(() => import("../../Components/Promo/Promo"));
const CtaBottom = lazy(() => import("../../Components/CtaBottom/CtaBottom"));
const NewFooter = lazy(() => import("../../Components/NewFooter/NewFooter"));

import RotatingCTA from "../../Components/RotatingCTA/RotatingCTA";
import TestimoniOrtuSiswa from "../../Components/TestimoniOrtuSiswa/TestimoniOrtuSiswa";
import formatSlugToTitle from "../../lib/FormatSliceSlug";
import { getDataJumbotronKelurahan } from "../../Request/Jumbotron/JumbotronKelurahan/getDataJumbotronKelurahan.request";
import { getDataJumbotronKelurahanChild } from "../../Request/Jumbotron/JumbotronKelurahan/getDataJumbotronKelurahanChild.request";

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

const HalamanKel = () => {
  const { kelurahanSlug } = useParams();
  const [dataJumbotronKelurahan, setDataJumbotronKelurahan] = useState(null);
  const [dataChildJumbotronKelurahan, setDataChildJumbotronKelurahan] =
    useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getDataJumbotronKelurahan();
        console.log("ini adalah data console", result);
        setDataJumbotronKelurahan(result.data[0]);

        const response = await getDataJumbotronKelurahanChild(kelurahanSlug);
        setDataChildJumbotronKelurahan(response.data);
      } catch (error) {
        console.error("❌ Gagal fetch data:", error);
      }
    };
    fetchData();
  }, [kelurahanSlug]);

  const formattedKelurahanName = formatSlugToTitle(kelurahanSlug);

  return (
    <>
      <Helmet>
        <title>{`Les Privat ${formattedKelurahanName} - Guru ke Rumah & Online #1`}</title>
        <meta charSet="utf-8" />
        <meta
          name="description"
          content={`Layanan Les Privat di ${formattedKelurahanName} untuk TK, SD, SMP, SMA, OSN, TKA, UTBK SNBT, Simak UI, CBT UGM, Mahasiswa & Umum. Guru dari UI, UGM, ITB ke rumah atau online untuk semua mata pelajaran.`}
        />
        <meta
          name="keywords"
          content={`Alfa Privat ${formattedKelurahanName}, Les Privat Terdekat ${formattedKelurahanName}, Guru Privat ${formattedKelurahanName}, Bimbel SD SMP SMA ${formattedKelurahanName}, Persiapan UTBK SNBT SIMAK UI ${formattedKelurahanName}, Les Privat Mahasiswa & Umum`}
        />
        <meta name="author" content="Bimbel Alfa Privat" />
        <meta
          property="og:title"
          content={`Les Privat ${formattedKelurahanName} - Semua Jenjang & Program`}
        />
        <meta
          property="og:description"
          content={`Cari guru privat di ${formattedKelurahanName}? Alfa Privat menyediakan layanan les ke rumah & online untuk semua jenjang pendidikan dan semua mata pelajaran.`}
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:image"
          content={
            dataJumbotronKelurahan?.image_url ||
            "https://mytutor.alfaprivat.com/images/model_Kecamatan.webp"
          }
        />
        <meta
          property="og:url"
          content={`https://mytutor.alfaprivat.com/bimbel-di/${kelurahanSlug}`}
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content={`Guru Les Privat ke Rumah di ${formattedKelurahanName}`}
        />
        <meta
          name="twitter:description"
          content={`Daftar les privat di ${formattedKelurahanName}. Program: TK-SMA, OSN, UTBK, SIMAK UI, CBT UGM, hingga Mahasiswa & Umum.`}
        />
        <link
          rel="canonical"
          href={`https://mytutor.alfaprivat.com/bimbel-di/${kelurahanSlug}`}
        />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: `Alfa Privat ${formattedKelurahanName}`,
            serviceType: "Private Tutoring",
            description: `Bimbingan belajar dan les privat berkualitas di wilayah ${formattedKelurahanName}.`,
            areaServed: {
              "@type": "AdministrativeArea",
              name: formattedKelurahanName,
            },
            provider: {
              "@type": "LocalBusiness",
              name: "Alfa Privat",
              url: `https://mytutor.alfaprivat.com/bimbel-di/${kelurahanSlug}`,
            },
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Program Belajar Lengkap",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Les Privat TK, SD, SMP, SMA (Semua Mapel)",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Persiapan Kompetisi OSN & TKA",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Intensif UTBK SNBT, SIMAK UI, & CBT UGM",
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

      {/* Above the fold */}
      <Navbar />
      <main>
        <div className="container-jumbotron-kelurahan">
          <div className="text-jumbotron-kelurahan">
            <h1 className="title-jumbotron-kelurahan">
              {dataChildJumbotronKelurahan?.title}
            </h1>
            <p className="desk-jumbotron-kelurahan">
              {dataChildJumbotronKelurahan?.description}
            </p>

            <RotatingCTA className="btn-jumbotron-kelurahan">
              {dataJumbotronKelurahan?.button_text || "Daftar Sekarang!"}
            </RotatingCTA>
          </div>

          <img
            loading="eager"
            src={dataJumbotronKelurahan?.url_image}
            alt={`Guru Les Privat Profesional di ${formattedKelurahanName} untuk TK, SD, SMP, SMA, dan Mahasiswa. Belajar Lebih Mudah dengan Guru Terbaik dari Alfa Privat.`}
            className="model-jumbotron-kelurahan"
          />
        </div>
        <div className="bar-jumbotron-kota"></div>
        <Statistik />
        <FloatWa />

        {/* Below the fold */}
        <Suspense fallback={<SectionLoader />}>
          <SlideLogoSekolah />
          <AboutUs />
          <WhenWeNeedTeacher wilayah={formattedKelurahanName} />
          <SistemBelajar wilayah={formattedKelurahanName} />
          <ProgramBelajar wilayah={formattedKelurahanName} />
          <Keunggulan />
          <ListSekolah />
          <Kurikulum />
          <Mapel wilayah={formattedKelurahanName} />
          <AlasanMemilihAlfa wilayah={formattedKelurahanName} />
          <Tutor wilayah={formattedKelurahanName} />
          <SuccessStory wilayah={formattedKelurahanName} />
          <Testimoni />
          <TestimoniOrtuSiswa wilayah={formattedKelurahanName} />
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

export default HalamanKel;
