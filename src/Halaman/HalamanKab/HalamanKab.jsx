import { lazy, Suspense, useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useParams } from "react-router-dom";
import "./HalamanKab.css";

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
import { getDataJumbotronKabupaten } from "../../Request/Jumbotron/JumbotronKabupaten/getDataJumbotronKabupaten.request";
import { getDataJumbotronKabupatenChild } from "../../Request/Jumbotron/JumbotronKabupaten/getDataJumbotronKabupatenChild.request";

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

const HalamanKab = () => {
  const { kabupatenSlug } = useParams();
  const [dataJumbotronKabupaten, setDataJumbotronKabupaten] = useState(null);
  const [dataChildJumbotronKabupaten, setDataChildJumbotronKabupaten] =
    useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getDataJumbotronKabupaten();
        setDataJumbotronKabupaten(result.data[0]);

        const response = await getDataJumbotronKabupatenChild(kabupatenSlug);
        setDataChildJumbotronKabupaten(response.data);
      } catch (error) {
        console.error("❌ Gagal fetch data:", error);
      }
    };
    fetchData();
  }, [kabupatenSlug]);

  const formattedKabupatenName = formatSlugToTitle(kabupatenSlug);

  return (
    <>
      <Helmet>
        <title>{`Les Privat ${formattedKabupatenName} No.1: TK-SMA, UTBK, SIMAK UI & Umum`}</title>
        <meta charSet="utf-8" />
        <meta
          name="description"
          content={`Layanan Les Privat ${formattedKabupatenName} untuk TK, SD, SMP, SMA, OSN, TKA, UTBK SNBT, Simak UI, CBT UGM, Mahasiswa, & Umum. Guru ke rumah atau online untuk SEMUA mata pelajaran. Tingkatkan prestasi bersama Alfa Privat!`}
        />
        <meta
          name="keywords"
          content={`Alfa Privat ${formattedKabupatenName}, Les Privat TK SD SMP SMA ${formattedKabupatenName}, Persiapan UTBK SNBT ${formattedKabupatenName}, Guru SIMAK UI CBT UGM ${formattedKabupatenName}, Les OSN TKA ${formattedKabupatenName}, Les Privat Mahasiswa Umum ${formattedKabupatenName}, Bimbel Semua Mata Pelajaran`}
        />
        <meta name="author" content="Bimbel Alfa Privat" />
        <meta
          property="og:title"
          content={`Les Privat Terbaik di ${formattedKabupatenName} - Semua Jenjang & Program`}
        />
        <meta
          property="og:description"
          content={`Dapatkan guru privat terbaik di ${formattedKabupatenName}. Melayani TK hingga persiapan masuk PTN (UTBK, SIMAK UI, CBT UGM) & Umum. Semua mata pelajaran tersedia!`}
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:image"
          content={
            dataJumbotronKabupaten?.image_url ||
            "https://mytutor.alfaprivat.com/images/model_kabupaten.webp"
          }
        />
        <meta
          property="og:url"
          content={`https://mytutor.alfaprivat.com/bimbel-les-privat/${kabupatenSlug}`}
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content={`Les Privat ${formattedKabupatenName} - TK, SMA, UTBK & Mahasiswa`}
        />
        <meta
          name="twitter:description"
          content={`Solusi belajar di ${formattedKabupatenName}. Program lengkap: OSN, TKA, UTBK SNBT, Simak UI, CBT UGM, Mahasiswa & Umum.`}
        />
        <link
          rel="canonical"
          href={`https://mytutor.alfaprivat.com/bimbel-les-privat/${kabupatenSlug}`}
        />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            serviceType: "Les Privat & Bimbingan Belajar",
            provider: {
              "@type": "LocalBusiness",
              name: "Alfa Privat",
              address: {
                "@type": "PostalAddress",
                addressLocality: formattedKabupatenName,
                addressRegion: "Indonesia",
              },
            },
            areaServed: { "@type": "City", name: formattedKabupatenName },
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Program Les Privat Lengkap",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Les Privat TK & SD (Semua Mapel)",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Les Privat SMP & SMA (IPA/IPS/Bahasa)",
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
        <div className="container-jumbotron-kabupaten">
          <div className="text-jumbotron-kabupaten">
            <h1 className="title-jumbotron-kabupaten">
              {dataChildJumbotronKabupaten?.title}
            </h1>

            <p className="desk-jumbotron-kabupaten">
              {dataChildJumbotronKabupaten?.description}
            </p>

            <RotatingCTA className="btn-jumbotron-kabupaten">
              {dataJumbotronKabupaten?.button_text || "Daftar Sekarang!"}
            </RotatingCTA>
          </div>

          <img
            loading="eager"
            src={dataJumbotronKabupaten?.url_image}
            alt={`Guru Les Privat Profesional di ${formattedKabupatenName} untuk TK, SD, SMP, SMA, dan Mahasiswa. Belajar Lebih Mudah dengan Guru Terbaik dari Alfa Privat.`}
            className="model-jumbotron-kabupaten"
          />
        </div>
        {/* <div className="bar-jumbotron-kota"></div> */}
        <Statistik />
        <FloatWa />

        {/* Below the fold */}
        <Suspense fallback={<SectionLoader />}>
          <SlideLogoSekolah />
          <AboutUs />
          <WhenWeNeedTeacher wilayah={formattedKabupatenName} />
          <SistemBelajar wilayah={formattedKabupatenName} />
          <ProgramBelajar wilayah={formattedKabupatenName} />
          <Keunggulan />
          <ListSekolah />
          <Kurikulum />
          <Mapel wilayah={formattedKabupatenName} />
          <AlasanMemilihAlfa wilayah={formattedKabupatenName} />
          <Tutor wilayah={formattedKabupatenName} />
          <SuccessStory wilayah={formattedKabupatenName} />
          <Testimoni />
          <TestimoniOrtuSiswa wilayah={formattedKabupatenName} />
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

export default HalamanKab;
