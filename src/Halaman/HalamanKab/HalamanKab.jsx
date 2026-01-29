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
        <title>{`Les Privat di ${formattedKabupatenName} Guru Datang ke Rumah & Online Alfa Privat`}</title>
        <meta charSet="utf-8" />
        <meta
          name="description"
          content={`Temukan layanan les privat terbaik di ${formattedKabupatenName}. Guru berpengalaman untuk TK, SD, SMP, SMA, UTBK, SNBT, SIMAK UI, UGM, dan program lainnya. Daftar sekarang di Alfa Privat!`}
        />
        <meta
          name="keywords"
          content={`Alfa Privat ${formattedKabupatenName}, Les Privat ${formattedKabupatenName}, Bimbel terbaik ${formattedKabupatenName}, Guru les privat ${formattedKabupatenName}, Bimbingan belajar ${formattedKabupatenName}, Les online ${formattedKabupatenName}, Les privat SD SMP SMA ${formattedKabupatenName}`}
        />
        <meta name="author" content="Bimbel Alfa Privat" />

        {/* Open Graph Meta Tags for Social Media Sharing */}
        <meta
          property="og:title"
          content={`Les Privat di ${formattedKabupatenName} Guru Datang ke Rumah & Online Alfa Privat`}
        />

        <meta
          property="og:description"
          content={`Temukan layanan les privat terbaik di ${formattedKabupatenName}. Guru berpengalaman untuk TK, SD, SMP, SMA, UTBK, SNBT, SIMAK UI, UGM, dan program lainnya. Daftar sekarang!`}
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

        {/* Twitter Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content={`Les Privat ${formattedKabupatenName} Guru Datang ke Rumah & Online Alfa Privat`}
        />
        <meta
          name="twitter:description"
          content={`Cari les privat berkualitas di ${formattedKabupatenName}? Daftar di Alfa Privat! Les privat terbaik untuk TK, SD, SMP, SMA, UTBK, SIMAK UI, UGM, OSN, dan lainnya.`}
        />
        <meta
          name="twitter:image"
          content="https://mytutor.alfaprivat.com/images/model_kabupaten.webp"
        />
        {/* Canonical URL */}
        <link
          rel="canonical"
          href={`https://mytutor.alfaprivat.com/bimbel-les-privat/${kabupatenSlug}`}
        />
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
