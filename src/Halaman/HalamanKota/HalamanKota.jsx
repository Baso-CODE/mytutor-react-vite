import { lazy, Suspense, useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useParams } from "react-router-dom";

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
import { getDataJumbotronKota } from "../../Request/Jumbotron/JumbotronKota/getDataJumbotronKota.request";
import { getDataJumbotronKotaChild } from "../../Request/Jumbotron/JumbotronKota/getDataJumbotronKotaChild.request";
import "./HalamanKota.css";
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

const HalamanKota = () => {
  const { kotaSlug } = useParams();
  const [dataJumbotronKota, setDataJumbotronKota] = useState(null);
  const [dataChildJumbotronKota, setDataChildJumbotronKota] = useState(null);
  // const contactData = useAppSelector(selectContactCsData);
  // const finalUrl = contactData?.linkCTA;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getDataJumbotronKota();
        setDataJumbotronKota(result.data[0]);

        const response = await getDataJumbotronKotaChild(kotaSlug);
        setDataChildJumbotronKota(response.data);
      } catch (error) {
        console.error("❌ Gagal fetch data:", error);
      }
    };
    fetchData();
  }, [kotaSlug]);

  const formattedKota = formatSlugToTitle(kotaSlug);

  return (
    <>
      <Helmet>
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
        <link
          rel="canonical"
          href={`https://mytutor.alfaprivat.com/les-privat/${kotaSlug}`}
        />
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
              ratingValue: "5.0",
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

      {/* Above the fold — langsung render */}
      <Navbar />
      <div className="container-jumbotron-kota">
        <div className="text-jumbotron-kota">
          <h1 className="title-jumbotron-kota">
            {dataChildJumbotronKota?.title}
          </h1>
          <p className="desk-jumbotron-kota">
            {dataChildJumbotronKota?.description}
          </p>
          <RotatingCTA className="btn-jumbotron">
            {dataJumbotronKota?.button_text || "Daftar Sekarang!"}
          </RotatingCTA>
        </div>
        <img
          loading="eager"
          src={dataJumbotronKota?.url_image}
          alt={`Guru Les Privat Terbaik di ${formattedKota} untuk Semua Jenjang Pendidikan. Belajar Lebih Efektif dengan Tutor Profesional dari Alfa Privat.`}
          className="model-jumbotron-kota"
        />
      </div>
      {/* <div className="bar-jumbotron-kota"></div> */}
      <Statistik />
      <FloatWa />

      {/* Below the fold — lazy load */}
      <Suspense fallback={<SectionLoader />}>
        <SlideLogoSekolah />
        <AboutUs />
        <WhenWeNeedTeacher wilayah={formattedKota} />
        <SistemBelajar wilayah={formattedKota} />
        <ProgramBelajar wilayah={formattedKota} />
        <Keunggulan />
        <ListSekolah />
        <Kurikulum />
        <Mapel wilayah={formattedKota} />
        <AlasanMemilihAlfa wilayah={formattedKota} />
        <Tutor wilayah={formattedKota} />
        <SuccessStory wilayah={formattedKota} />
        <Testimoni />
        <TestimoniOrtuSiswa wilayah={formattedKota} />
        <Gallery />
        <AlurPendaftaran />
        <Faq />
        <Promo />
        <CtaBottom />
        <NewFooter />
      </Suspense>
    </>
  );
};

export default HalamanKota;
