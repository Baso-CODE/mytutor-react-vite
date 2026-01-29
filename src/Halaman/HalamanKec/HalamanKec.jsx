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
import { getDataJumbotronKecamatan } from "../../Request/Jumbotron/JumbotronKecamatan/getDataJumbotronKecamatan.request";
import { getDataJumbotronKecamatanChild } from "../../Request/Jumbotron/JumbotronKecamatan/getDataJumbotronKecamatanChild.request";
import formatSlugToTitle from "../../lib/FormatSliceSlug";
import { selectContactCsData } from "../../lib/features/contactCsSlice";
import { useAppSelector } from "../../lib/hooks";

const HalamanKec = () => {
  const { kecamatanSlug } = useParams();
  const [dataJumbotronKecamatan, setDataJumbotronKecamatan] = useState(null);
  const [dataChildJumbotronKecamatan, setDataChildJumbotronKecamatan] =
    useState(null);
  const contactData = useAppSelector(selectContactCsData);
  const finalUrl = contactData?.linkCTA;

  useEffect(() => {
    const fetchData = async () => {
      try {
        // JUMBOTRON KECAMATAN
        const result = await getDataJumbotronKecamatan();
        setDataJumbotronKecamatan(result.data[0]);

        // JUMBOTRON KECAMATAN CHILD
        const response = await getDataJumbotronKecamatanChild(kecamatanSlug);
        setDataChildJumbotronKecamatan(response.data);
      } catch (error) {
        console.error("❌ Gagal fetch data:", error);
      }
    };

    fetchData();
  }, [kecamatanSlug]);

  if (!dataJumbotronKecamatan || !dataChildJumbotronKecamatan) {
    return <Loading />;
  }
  const formattedKecamatanName = formatSlugToTitle(kecamatanSlug);
  return (
    <React.Fragment>
      <Helmet>
        <title>{`Les Privat ${formattedKecamatanName} TK SD SMP SMA OSN UTBK SNBT SIMAK UI CBT UGM Mahasiswa, Privat Online & Guru ke Rumah Berkualitas`}</title>
        <meta charSet="utf-8" />
        <meta
          name="description"
          content={`Bimbel Les Privat di ${formattedKecamatanName} TK SD SMP SMA OSN UTBK SNBT SIMAK UI CBT UGM Mahasiswa TNI POLRI CPNS, Guru Privat UI UGM ITB & PTN Unggulan ke Rumah, Bisa Online`}
        />
        <meta
          name="keywords"
          content={`Alfa Privat ${formattedKecamatanName}, Les Privat ${formattedKecamatanName}, Bimbel terbaik ${formattedKecamatanName}, Guru les privat ${formattedKecamatanName}, Bimbingan belajar ${formattedKecamatanName}, Les online ${formattedKecamatanName}, Les privat SD SMP SMA ${formattedKecamatanName}`}
        />
        <meta name="author" content="Bimbel Alfa Privat" />

        {/* Open Graph Meta Tags for Social Media Sharing */}
        <meta
          property="og:title"
          content={`Les Privat ${formattedKecamatanName} TK SD SMP SMA OSN UTBK SNBT SIMAK UI CBT UGM Mahasiswa, Privat Online & Guru ke Rumah Berkualitas`}
        />

        <meta
          property="og:description"
          content={`Bimbel Les Privat di ${formattedKecamatanName} TK SD SMP SMA OSN UTBK SNBT SIMAK UI CBT UGM Mahasiswa TNI POLRI CPNS, Guru Privat UI UGM ITB & PTN Unggulan ke Rumah, Bisa Online`}
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:image"
          content={
            dataJumbotronKecamatan
              ? dataJumbotronKecamatan.image_url
              : "https://mytutor.alfaprivat.com/images/model_Kecamatan.webp"
          }
        />
        <meta
          property="og:url"
          content={`https://mytutor.alfaprivat.com/bimbel-privat/${kecamatanSlug}`}
        />

        {/* Twitter Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content={`Les Privat ${formattedKecamatanName} TK SD SMP SMA OSN UTBK SNBT SIMAK UI CBT UGM Mahasiswa, Privat Online & Guru ke Rumah Berkualitas`}
        />
        <meta
          name="twitter:description"
          content={`Bimbel Les Privat di ${formattedKecamatanName} TK SD SMP SMA OSN UTBK SNBT SIMAK UI CBT UGM Mahasiswa TNI POLRI CPNS, Guru Privat UI UGM ITB & PTN Unggulan ke Rumah, Bisa Online`}
        />
        <meta
          name="twitter:image"
          content="https://mytutor.alfaprivat.com/images/model_Kecamatan.webp"
        />
        {/* Canonical URL */}
        <link
          rel="canonical"
          href={`https://mytutor.alfaprivat.com/bimbel-privat/${kecamatanSlug}`}
        />
      </Helmet>
      <Navbar />
      <div className="container-jumbotron-kota">
        <div className="text-jumbotron-kota">
          <h1 className="title-jumbotron-kota">
            {dataChildJumbotronKecamatan.title}
          </h1>
          <p className="desk-jumbotron-kota">
            {dataChildJumbotronKecamatan.description}
          </p>
          <a href={finalUrl} className="btn-jumbotron">
            {dataJumbotronKecamatan.button_text}
          </a>
        </div>
        <img
          loading="eager"
          src={dataJumbotronKecamatan.url_image}
          alt={`Guru Les Privat Profesional di ${formattedKecamatanName} untuk TK, SD, SMP, SMA, dan Mahasiswa. Belajar Lebih Mudah dengan Guru Terbaik dari Alfa Privat.`}
          className="model-jumbotron-kota"
        />
      </div>
      <div className="bar-jumbotron-kota"></div>
      <Statistik />
      <SlideLogoSekolah />
      <WhenWeNeedTeacher />
      <AboutUs />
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

export default HalamanKec;
