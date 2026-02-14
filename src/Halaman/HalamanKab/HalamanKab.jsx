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
import { getDataJumbotronKabupaten } from "../../Request/Jumbotron/JumbotronKabupaten/getDataJumbotronKabupaten.request";
import { getDataJumbotronKabupatenChild } from "../../Request/Jumbotron/JumbotronKabupaten/getDataJumbotronKabupatenChild.request";

const HalamanKab = () => {
  const { kabupatenSlug } = useParams();
  const [dataJumbotronKabupaten, setDataJumbotronKabupaten] = useState(null);
  const [dataChildJumbotronKabupaten, setDataChildJumbotronKabupaten] =
    useState(null);
  const contactData = useAppSelector(selectContactCsData);
  const finalUrl = contactData?.linkCTA;

  useEffect(() => {
    const fetchData = async () => {
      try {
        // JUMBOTRON KABUPATEN
        const result = await getDataJumbotronKabupaten();
        setDataJumbotronKabupaten(result.data[0]);

        // JUMBOTRON KABUPATEN CHILD
        const response = await getDataJumbotronKabupatenChild(kabupatenSlug);
        setDataChildJumbotronKabupaten(response.data);
      } catch (error) {
        console.error("❌ Gagal fetch data:", error);
      }
    };

    fetchData();
  }, [kabupatenSlug]);

  if (!dataJumbotronKabupaten || !dataChildJumbotronKabupaten) {
    return <Loading />;
  }
  const formattedKabupatenName = formatSlugToTitle(kabupatenSlug);
  return (
    <React.Fragment>
      <Helmet>
        <title>{`Les Privat ${formattedKabupatenName} No.1: TK-SMA, UTBK, SIMAK UI & Umum`}</title>

        <meta charSet="utf-8" />

        {/* 2. Meta Description: Mencakup SEMUA program yang diminta */}
        <meta
          name="description"
          content={`Layanan Les Privat ${formattedKabupatenName} untuk TK, SD, SMP, SMA, OSN, TKA, UTBK SNBT, Simak UI, CBT UGM, Mahasiswa, & Umum. Guru ke rumah atau online untuk SEMUA mata pelajaran. Tingkatkan prestasi bersama Alfa Privat!`}
        />

        {/* 3. Meta Keywords: Relevan untuk SEO lokal */}
        <meta
          name="keywords"
          content={`Alfa Privat ${formattedKabupatenName}, Les Privat TK SD SMP SMA ${formattedKabupatenName}, Persiapan UTBK SNBT ${formattedKabupatenName}, Guru SIMAK UI CBT UGM ${formattedKabupatenName}, Les OSN TKA ${formattedKabupatenName}, Les Privat Mahasiswa Umum ${formattedKabupatenName}, Bimbel Semua Mata Pelajaran`}
        />
        <meta name="author" content="Bimbel Alfa Privat" />

        {/* Open Graph Tags */}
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
            dataJumbotronKabupaten
              ? dataJumbotronKabupaten.image_url
              : "https://mytutor.alfaprivat.com/images/model_kabupaten.webp"
          }
        />
        <meta
          property="og:url"
          content={`https://mytutor.alfaprivat.com/bimbel-les-privat/${kabupatenSlug}`}
        />

        {/* Twitter Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content={`Les Privat ${formattedKabupatenName} - TK, SMA, UTBK & Mahasiswa`}
        />
        <meta
          name="twitter:description"
          content={`Solusi belajar di ${formattedKabupatenName}. Program lengkap: OSN, TKA, UTBK SNBT, Simak UI, CBT UGM, Mahasiswa & Umum.`}
        />

        {/* Canonical Link */}
        <link
          rel="canonical"
          href={`https://mytutor.alfaprivat.com/bimbel-les-privat/${kabupatenSlug}`}
        />

        {/* 4. JSON-LD Schema: KUNCI UNTUK HALAMAN 1 */}
        {/* Ini membantu Google memahami struktur bisnis dan layanan Anda secara detail */}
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
            areaServed: {
              "@type": "City",
              name: formattedKabupatenName,
            },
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
      <Navbar />
      <div className="container-jumbotron-kota">
        <div className="text-jumbotron-kota">
          <h1 className="title-jumbotron-kota">
            {dataChildJumbotronKabupaten.title}
          </h1>
          <p className="desk-jumbotron-kota">
            {dataChildJumbotronKabupaten.description}
          </p>
          <a href={finalUrl} className="btn-jumbotron">
            {dataJumbotronKabupaten.button_text}
          </a>
        </div>
        <img
          loading="eager"
          src={dataJumbotronKabupaten.url_image}
          alt={`Guru Les Privat Profesional di ${formattedKabupatenName} untuk TK, SD, SMP, SMA, dan Mahasiswa. Belajar Lebih Mudah dengan Guru Terbaik dari Alfa Privat.`}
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

export default HalamanKab;
