import { lazy, Suspense, useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useParams } from "react-router-dom";
import "./HalamanKec.css";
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

import TestimoniOrtuSiswa from "../../Components/TestimoniOrtuSiswa/TestimoniOrtuSiswa";
import formatSlugToTitle from "../../lib/FormatSliceSlug";
import { getDataJumbotronKecamatan } from "../../Request/Jumbotron/JumbotronKecamatan/getDataJumbotronKecamatan.request";
import { getDataJumbotronKecamatanChild } from "../../Request/Jumbotron/JumbotronKecamatan/getDataJumbotronKecamatanChild.request";
import RotatingCTA from "../../Components/RotatingCTA/RotatingCTA";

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

const HalamanKec = () => {
  const { kecamatanSlug } = useParams();
  const [dataJumbotronKecamatan, setDataJumbotronKecamatan] = useState(null);
  const [dataChildJumbotronKecamatan, setDataChildJumbotronKecamatan] =
    useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getDataJumbotronKecamatan();
        setDataJumbotronKecamatan(result.data[0]);

        const response = await getDataJumbotronKecamatanChild(kecamatanSlug);
        setDataChildJumbotronKecamatan(response.data);
      } catch (error) {
        console.error("❌ Gagal fetch data:", error);
      }
    };
    fetchData();
  }, [kecamatanSlug]);

  const formattedKecamatanName = formatSlugToTitle(kecamatanSlug);

  return (
    <>
      <Helmet>
        <title>{`Les Privat ${formattedKecamatanName} (Semua Mapel) - Guru ke Rumah & Online`}</title>
        <meta charSet="utf-8" />
        <meta
          name="description"
          content={`Layanan Les Privat ${formattedKecamatanName} lengkap: TK, SD, SMP, SMA, OSN, TKA, UTBK SNBT, Simak UI, CBT UGM, Mahasiswa & Umum. Guru dari PTN favorit siap ke rumah atau online. Daftar sekarang!`}
        />
        <meta
          name="keywords"
          content={`Alfa Privat ${formattedKecamatanName}, Les Privat ${formattedKecamatanName}, Bimbel Terbaik ${formattedKecamatanName}, Guru Privat TK SD SMP SMA ${formattedKecamatanName}, Persiapan UTBK SNBT SIMAK UI CBT UGM, Les Privat Mahasiswa & Umum`}
        />
        <meta name="author" content="Bimbel Alfa Privat" />
        <meta
          property="og:title"
          content={`Les Privat Terbaik di ${formattedKecamatanName} - Semua Jenjang & Program`}
        />
        <meta
          property="og:description"
          content={`Tingkatkan prestasi siswa di ${formattedKecamatanName} dengan guru privat berkualitas. Melayani TK hingga persiapan masuk PTN & Umum. Semua mata pelajaran tersedia!`}
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:image"
          content={
            dataJumbotronKecamatan?.image_url ||
            "https://mytutor.alfaprivat.com/images/model_Kecamatan.webp"
          }
        />
        <meta
          property="og:url"
          content={`https://mytutor.alfaprivat.com/bimbel-privat/${kecamatanSlug}`}
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content={`Les Privat ${formattedKecamatanName} - TK, SMA, UTBK & Mahasiswa`}
        />
        <meta
          name="twitter:description"
          content={`Solusi belajar di ${formattedKecamatanName}. Program lengkap: OSN, TKA, UTBK SNBT, Simak UI, CBT UGM, Mahasiswa & Umum.`}
        />
        <link
          rel="canonical"
          href={`https://mytutor.alfaprivat.com/bimbel-privat/${kecamatanSlug}`}
        />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: `Les Privat Alfa Privat ${formattedKecamatanName}`,
            serviceType: "Tutor & Bimbingan Belajar",
            description: `Layanan les privat profesional di wilayah ${formattedKecamatanName} untuk semua jenjang pendidikan.`,
            areaServed: { "@type": "District", name: formattedKecamatanName },
            provider: {
              "@type": "LocalBusiness",
              name: "Alfa Privat",
              image: "https://mytutor.alfaprivat.com/images/logo.png",
            },
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Katalog Program Belajar",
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
                    name: "Les Privat SMP & SMA (IPA/IPS/Bahasa)",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Persiapan OSN, TKA, UTBK SNBT",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Intensif SIMAK UI & CBT UGM",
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
        <div className="container-jumbotron-kecamatan">
          <div className="text-jumbotron-kecamatan">
            <h1 className="title-jumbotron-kecamatan">
              {dataChildJumbotronKecamatan?.title}
            </h1>

            <p className="desk-jumbotron-kecamatan">
              {dataChildJumbotronKecamatan?.description}
            </p>
            <RotatingCTA className="btn-jumbotron-kecamatan">
              {dataJumbotronKecamatan?.button_text || "Daftar Sekarang!"}
            </RotatingCTA>
          </div>

          <img
            loading="eager"
            src={dataJumbotronKecamatan?.url_image}
            alt={`Guru Les Privat Profesional di ${formattedKecamatanName} untuk TK, SD, SMP, SMA, dan Mahasiswa. Belajar Lebih Mudah dengan Guru Terbaik dari Alfa Privat.`}
            className="model-jumbotron-kecamatan"
          />
        </div>
        <div className="bar-jumbotron-kota"></div>
        <Statistik />
        <FloatWa />

        {/* Below the fold */}
        <Suspense fallback={<SectionLoader />}>
          <SlideLogoSekolah />
          <WhenWeNeedTeacher wilayah={formattedKecamatanName} />
          <AboutUs />
          <SistemBelajar wilayah={formattedKecamatanName} />
          <ProgramBelajar wilayah={formattedKecamatanName} />
          <Keunggulan />
          <ListSekolah />
          <Kurikulum />
          <Mapel wilayah={formattedKecamatanName} />
          <AlasanMemilihAlfa wilayah={formattedKecamatanName} />
          <Tutor wilayah={formattedKecamatanName} />
          <SuccessStory wilayah={formattedKecamatanName} />
          <Testimoni />
          <TestimoniOrtuSiswa wilayah={formattedKecamatanName} />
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

export default HalamanKec;
