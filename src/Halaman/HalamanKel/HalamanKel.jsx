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
        {/* 1. Meta Title: Dibuat sangat spesifik untuk menarik pencarian lokal */}
        <title>{`Les Privat ${formattedKelurahanName} - Guru ke Rumah & Online #1`}</title>

        <meta charSet="utf-8" />

        {/* 2. Meta Description: Menyertakan SEMUA program & mata pelajaran sesuai permintaan */}
        <meta
          name="description"
          content={`Layanan Les Privat di ${formattedKelurahanName} untuk TK, SD, SMP, SMA, OSN, TKA, UTBK SNBT, Simak UI, CBT UGM, Mahasiswa & Umum. Guru dari UI, UGM, ITB ke rumah atau online untuk semua mata pelajaran.`}
        />

        {/* 3. Keywords: Fokus pada variasi nama kelurahan dan program utama */}
        <meta
          name="keywords"
          content={`Alfa Privat ${formattedKelurahanName}, Les Privat Terdekat ${formattedKelurahanName}, Guru Privat ${formattedKelurahanName}, Bimbel SD SMP SMA ${formattedKelurahanName}, Persiapan UTBK SNBT SIMAK UI ${formattedKelurahanName}, Les Privat Mahasiswa & Umum`}
        />
        <meta name="author" content="Bimbel Alfa Privat" />

        {/* Open Graph Tags */}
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
            dataJumbotronKelurahan
              ? dataJumbotronKelurahan.image_url
              : "https://mytutor.alfaprivat.com/images/model_Kecamatan.webp"
          }
        />
        <meta
          property="og:url"
          content={`https://mytutor.alfaprivat.com/bimbel-di/${kelurahanSlug}`}
        />

        {/* Twitter Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content={`Guru Les Privat ke Rumah di ${formattedKelurahanName}`}
        />
        <meta
          name="twitter:description"
          content={`Daftar les privat di ${formattedKelurahanName}. Program: TK-SMA, OSN, UTBK, SIMAK UI, CBT UGM, hingga Mahasiswa & Umum.`}
        />

        {/* Canonical Link */}
        <link
          rel="canonical"
          href={`https://mytutor.alfaprivat.com/bimbel-di/${kelurahanSlug}`}
        />

        {/* 4. JSON-LD Schema: Memberi tahu Google ini adalah layanan lokal yang sangat spesifik */}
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
