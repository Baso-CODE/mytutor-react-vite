import Cookies from "js-cookie";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Route, Routes, useLocation } from "react-router-dom";
import Analytics from "./Analytics";
import "./App.css";
import Loading from "./Components/Loading/Loading";
import CreateAboutAlfa from "./Dashboard/AboutAlfa/CreateAboutAlfa";
import EditAboutAlfa from "./Dashboard/AboutAlfa/EditAboutAlfa";
import ReadAboutAlfa from "./Dashboard/AboutAlfa/ReadAboutAlfa";
import AlasanAlfaPage from "./Dashboard/AlasanAlfa/AlasanAlfaPage/AlasanAlfaPage";
import CreateAlasanAlfa from "./Dashboard/AlasanAlfa/CreateAlasanAlfa";
import CreateListAlasanAlfa from "./Dashboard/AlasanAlfa/CreateListAlasanAlfa";
import EditAlasanAlfa from "./Dashboard/AlasanAlfa/EditAlasanAlfa";
import UpdateListAlasanAlfa from "./Dashboard/AlasanAlfa/EditListAlasanAlfa";
import CreateCategoryFaq from "./Dashboard/CrudFaq/CreateCategoryFaq";
import CreateCrudFaq from "./Dashboard/CrudFaq/CreateCrudFaq";
import CreateListsFaq from "./Dashboard/CrudFaq/CreateListFaq";
import EditCategoryFaq from "./Dashboard/CrudFaq/EditCategoryFaq";
import EditCrudFaq from "./Dashboard/CrudFaq/EditCrudFaq";
import EditListsFaq from "./Dashboard/CrudFaq/EditListFaq";
import FaqPage from "./Dashboard/CrudFaq/FaqPage/FaqPage";
import CreateBoxCTA from "./Dashboard/Cta/BoxCTA/CreateBoxCTA";
import EditBoxCTA from "./Dashboard/Cta/BoxCTA/EditBoxCTA";
import ReadBoxCTA from "./Dashboard/Cta/BoxCTA/ReadBoxCTA";
import CreateFloatCTA from "./Dashboard/Cta/FloatCTA/CreateFloatCTA";
import EditFloatCTA from "./Dashboard/Cta/FloatCTA/EditFloatCTA";
import ReadFloatCTA from "./Dashboard/Cta/FloatCTA/ReadFloatCTA";
import CreateFooterCTA from "./Dashboard/Cta/FooterCTA/CreateFooterCTA";
import CreateParentFooterCTA from "./Dashboard/Cta/FooterCTA/CreateParentFooterCTA";
import EditFooterCTA from "./Dashboard/Cta/FooterCTA/EditFooterCTA";
import EditParentFooterCTA from "./Dashboard/Cta/FooterCTA/EditParentFooterCTA";
import FooterCTAPage from "./Dashboard/Cta/FooterCTA/FooterCTAPage/FooterCTAPage";
import Dashboard from "./Dashboard/Dashboard";
import CreateGalleryBelajar from "./Dashboard/GalleryBelajar/CreateGalleryBelajar";
import CreateParentGalleryBelajar from "./Dashboard/GalleryBelajar/CreateParentGalleryBelajar";
import EditGalleryBelajar from "./Dashboard/GalleryBelajar/EditGalleryBelajar";
import EditParentGalleryBelajar from "./Dashboard/GalleryBelajar/EditParentGalleryBelajar";
import GalleryBelajarPage from "./Dashboard/GalleryBelajar/GalleryBelajarPage/GalleryBelajarPage";
import PrivateRoute from "./Dashboard/Helper/PrivateRouter";
import PublicRoute from "./Dashboard/Helper/PublicRouter";
import CreateHeroKab from "./Dashboard/Hero/HeroKab/CreateHeroKab";
import EditHeroKab from "./Dashboard/Hero/HeroKab/EditHeroKab";
import ReadHeroKab from "./Dashboard/Hero/HeroKab/ReadHeroKab";
import CreateHeroKec from "./Dashboard/Hero/HeroKec/CreateHeroKec";
import EditHeroKec from "./Dashboard/Hero/HeroKec/EditHeroKec";
import ReadHeroKec from "./Dashboard/Hero/HeroKec/ReadHeroKec";
import CreateHeroKel from "./Dashboard/Hero/HeroKel/CreateHeroKel";
import EditHeroKel from "./Dashboard/Hero/HeroKel/EditHeroKel";
import ReadHeroKel from "./Dashboard/Hero/HeroKel/ReadHeroKel";
import CreateHeroKota from "./Dashboard/Hero/HeroKota/CreateHeroKota";
import EditHeroKota from "./Dashboard/Hero/HeroKota/EditHeroKota";
import ReadHeroKota from "./Dashboard/Hero/HeroKota/ReadHeroKota";
import CreateHeroUtama from "./Dashboard/Hero/HeroUtama/CreateHeroUtama";
import EditHeroUtama from "./Dashboard/Hero/HeroUtama/EditHeroUtama";
import ReadHeroUtama from "./Dashboard/Hero/HeroUtama/ReadHeroUtama";
import CreateKeunggulan from "./Dashboard/Keunggulan/CreateKeuggulan";
import CreateParentKeunggulan from "./Dashboard/Keunggulan/CreateParentKeunggulan";
import EditKeunggulan from "./Dashboard/Keunggulan/EditKeunggulan";
import EditParentKeunggulan from "./Dashboard/Keunggulan/EditParentKeunggulan";
import KeunggulanPage from "./Dashboard/Keunggulan/KeunggulanPage/KeunggulanPage";
import CreateKurikulum from "./Dashboard/Kurikulum/CreateKurikulum";
import EditKurikulum from "./Dashboard/Kurikulum/EditKurikulum";
import ReadKurikulum from "./Dashboard/Kurikulum/ReadKurikulum";
import CreateListSekolah from "./Dashboard/ListSekolah/CreateListSekolah";
import EditListSekolah from "./Dashboard/ListSekolah/EditListSekolah";
import ReadListSekolah from "./Dashboard/ListSekolah/ReadListSekolah";
import Login from "./Dashboard/Login/Login";
import CreateLogoAsalSekolah from "./Dashboard/LogoAsalSekolah/CreateLogoAsalSekolah";
import EditLogoAsalSekolah from "./Dashboard/LogoAsalSekolah/EditLogoAsalSekolah";
import ReadLogoAsalSekolah from "./Dashboard/LogoAsalSekolah/ReadLogoAsalSekolah";
import CreateGrade from "./Dashboard/MasterTeacher/CreateGrade";
import CreateMasterTeacher from "./Dashboard/MasterTeacher/CreateMasterTeacher";
import EditGrade from "./Dashboard/MasterTeacher/EditGrade";
import EditMasterTeacher from "./Dashboard/MasterTeacher/EditMasterTeacher";
import MasterTeacherPage from "./Dashboard/MasterTeacher/MasterTeacherPage/MasterTeacherPage";
import CreateMataPelajaran from "./Dashboard/MataPelajaran/CreateMataPelajaran";
import CreateParentMataPelajaran from "./Dashboard/MataPelajaran/CreateParentMataPelajaran";
import EditMataPelajaran from "./Dashboard/MataPelajaran/EditMataPelajaran";
import EditParentMataPelajaran from "./Dashboard/MataPelajaran/EditParentMataPelajaran";
import MataPelajaranPage from "./Dashboard/MataPelajaran/MataPelajaranPage/MataPelajaranPage";
import AlurPendaftaranPage from "./Dashboard/Pendaftaran/AlurPendaftaranPage/AlurPendaftaranPage";
import CreateListPendaftaran from "./Dashboard/Pendaftaran/CreateListPendaftaran";
import CreatePendaftaran from "./Dashboard/Pendaftaran/CreatePendaftaran";
import EditListPendaftaran from "./Dashboard/Pendaftaran/EditListPendaftaran";
import EditPendaftaran from "./Dashboard/Pendaftaran/EditPendaftaran";
import CreateCategorySistemBelajar from "./Dashboard/SistemBelajar/CreateCategorySistemBelajar";
import CreateSistemBelajar from "./Dashboard/SistemBelajar/CreateSistemBelajar";
import EditCategorySistemBelajar from "./Dashboard/SistemBelajar/EditCategorySistemBelajar";
import EditSistemBelajar from "./Dashboard/SistemBelajar/EditSistemBelajar";
import SistemBelajarPage from "./Dashboard/SistemBelajar/SistemBelajarPage/SistemBelajarPage";
import CreateStatistik from "./Dashboard/Statistik/CreateStatistik";
import EditStatistik from "./Dashboard/Statistik/EditStatistik";
import ReadStatistik from "./Dashboard/Statistik/ReadStatistik";
import CreateParentTestimoni from "./Dashboard/Testimonial/CreateParentTestimoni";
import CreateTestimonial from "./Dashboard/Testimonial/CreateTestimonial";
import EditParentTestimoni from "./Dashboard/Testimonial/EditParentTestimoni";
import EditTestimonial from "./Dashboard/Testimonial/EditTestimonial";
import TestimonialPage from "./Dashboard/Testimonial/TestimonialPage/TestimonialPage";
import { baseUrl } from "./Dashboard/utils/config";
import HalamanKab from "./Halaman/HalamanKab/HalamanKab";
import HalamanKec from "./Halaman/HalamanKec/HalamanKec";
import HalamanKel from "./Halaman/HalamanKel/HalamanKel";
import HalamanKota from "./Halaman/HalamanKota/HalamanKota";
import Home from "./Home/Home";
import { fetchContactCs } from "./lib/features/contactCsSlice";
import { loginAction, logoutAction } from "./lib/features/userSlice";

function App() {
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  const dispatch = useDispatch();
  const isUserVerified = useSelector((state) => state.user.email);

  useEffect(() => {
    dispatch(fetchContactCs());
  }, [dispatch]);

  useEffect(() => {
    const token = Cookies.get("token_auth");

    const keepLogin = async () => {
      try {
        const response = await fetch(`${baseUrl}/users/keeplogin`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error("Keep login failed.");
        }

        const result = await response.json();
        dispatch(loginAction(result.data));
      } catch (error) {
        console.error("Error in keepLogin:", error);
        Cookies.remove("token_auth");
        dispatch(logoutAction());
      }
    };

    if (token) {
      keepLogin();
    } else {
      dispatch(logoutAction());
    }
  }, [dispatch, isUserVerified]);

  useEffect(() => {
    const handlePageChange = () => {
      setLoading(true);
      const timer = setTimeout(() => {
        setLoading(false);
      }, 500);

      return () => clearTimeout(timer); // Cleanup timer
    };

    handlePageChange();
  }, [location]); // Trigger effect saat location berubah

  return (
    <>
      <Analytics />
      {loading && <Loading />}
      <Routes>
        {/* DASHBOARD */}
        <Route
          exact
          path="/dashboard"
          element={<PrivateRoute element={<Dashboard />} />}></Route>
        <Route
          exact
          path="/login"
          element={<PublicRoute element={<Login />} />}></Route>
        <Route
          exact
          path="/"
          element={<PublicRoute element={<Home />} />}></Route>

        {/* STATISTIK */}
        <Route
          exact
          path="/statistik"
          element={<PrivateRoute element={<ReadStatistik />} />}></Route>
        <Route
          exact
          path="/statistik/tambah-data"
          element={<PrivateRoute element={<CreateStatistik />} />}></Route>
        <Route
          exact
          path="/statistik/edit-data/:id"
          element={<PrivateRoute element={<EditStatistik />} />}></Route>

        {/* LOGO ASAL SEKOLAH SISWA */}
        <Route
          exact
          path="/asal-sekolah-siswa"
          element={<PrivateRoute element={<ReadLogoAsalSekolah />} />}></Route>
        <Route
          exact
          path="/asal-sekolah-siswa/tambah-data"
          element={
            <PrivateRoute element={<CreateLogoAsalSekolah />} />
          }></Route>
        <Route
          exact
          path="/asal-sekolah-siswa/edit-data/:id"
          element={<PrivateRoute element={<EditLogoAsalSekolah />} />}></Route>

        {/* ABOUT ALFA */}
        <Route
          exact
          path="/about-alfa"
          element={<PrivateRoute element={<ReadAboutAlfa />} />}
        />
        <Route
          exact
          path="/about-alfa/tambah-data"
          element={<PrivateRoute element={<CreateAboutAlfa />} />}
        />
        <Route
          exact
          path="/about-alfa/edit-data/:id"
          element={<PrivateRoute element={<EditAboutAlfa />} />}
        />

        {/* SISTEM BELAJAR */}
        <Route
          exact
          path="/sistem-belajar"
          element={<PrivateRoute element={<SistemBelajarPage />} />}
        />
        <Route
          exact
          path="/sistem-belajar/tambah-data"
          element={<PrivateRoute element={<CreateSistemBelajar />} />}
        />
        <Route
          exact
          path="/sistem-belajar/edit-data/:id"
          element={<PrivateRoute element={<EditSistemBelajar />} />}
        />
        <Route
          exact
          path="/category-sistem-belajar/tambah-data/"
          element={<PrivateRoute element={<CreateCategorySistemBelajar />} />}
        />
        <Route
          exact
          path="/category-sistem-belajar/edit-data/:id"
          element={<PrivateRoute element={<EditCategorySistemBelajar />} />}
        />

        {/* LIST SEKOLAH */}
        <Route
          exact
          path="/list-sekolah"
          element={<PrivateRoute element={<ReadListSekolah />} />}
        />
        <Route
          exact
          path="/list-sekolah/tambah-data"
          element={<PrivateRoute element={<CreateListSekolah />} />}
        />
        <Route
          exact
          path="/list-sekolah/edit-data/:id"
          element={<PrivateRoute element={<EditListSekolah />} />}
        />

        {/* KURIKULUM */}
        <Route
          exact
          path="/kurikulum"
          element={<PrivateRoute element={<ReadKurikulum />} />}
        />
        <Route
          exact
          path="/kurikulum/tambah-data"
          element={<PrivateRoute element={<CreateKurikulum />} />}
        />
        <Route
          exact
          path="/kurikulum/edit-data/:id"
          element={<PrivateRoute element={<EditKurikulum />} />}
        />

        {/* MATA PELAJARAN */}
        <Route
          exact
          path="/mata-pelajaran"
          element={<PrivateRoute element={<MataPelajaranPage />} />}
        />
        <Route
          exact
          path="/mata-pelajaran/tambah-data"
          element={<PrivateRoute element={<CreateMataPelajaran />} />}
        />
        <Route
          exact
          path="/parent-mata-pelajaran/tambah-data"
          element={<PrivateRoute element={<CreateParentMataPelajaran />} />}
        />
        <Route
          exact
          path="/mata-pelajaran/edit-data/:id"
          element={<PrivateRoute element={<EditMataPelajaran />} />}
        />
        <Route
          exact
          path="/parent-mata-pelajaran/edit-data/:id"
          element={<PrivateRoute element={<EditParentMataPelajaran />} />}
        />

        {/* ALASAN ALFA */}
        <Route
          exact
          path="/alasan"
          element={<PrivateRoute element={<AlasanAlfaPage />} />}
        />
        <Route
          exact
          path="/alasan/tambah-data"
          element={<PrivateRoute element={<CreateAlasanAlfa />} />}
        />
        <Route
          exact
          path="/alasan/edit-data/:id"
          element={<PrivateRoute element={<EditAlasanAlfa />} />}
        />
        <Route
          exact
          path="/list-alasan/tambah-data"
          element={<PrivateRoute element={<CreateListAlasanAlfa />} />}
        />
        <Route
          exact
          path="/list-alasan/edit-data/:id"
          element={<PrivateRoute element={<UpdateListAlasanAlfa />} />}
        />

        {/* MASTER TEACHER */}
        <Route
          exact
          path="/master-teacher"
          element={<PrivateRoute element={<MasterTeacherPage />} />}
        />
        <Route
          exact
          path="/master-teacher/tambah-data"
          element={<PrivateRoute element={<CreateMasterTeacher />} />}
        />
        <Route
          exact
          path="/master-teacher/edit-data/:id"
          element={<PrivateRoute element={<EditMasterTeacher />} />}
        />
        <Route
          exact
          path="/grades-master-teacher/tambah-data/"
          element={<PrivateRoute element={<CreateGrade />} />}
        />
        <Route
          exact
          path="/grades-master-teacher/edit-data/:id"
          element={<PrivateRoute element={<EditGrade />} />}
        />

        {/* FAQ */}
        <Route
          exact
          path="/faq"
          element={<PrivateRoute element={<FaqPage />} />}
        />
        <Route
          exact
          path="/faq/tambah-data"
          element={<PrivateRoute element={<CreateCrudFaq />} />}
        />
        <Route
          exact
          path="/faq/edit-data/:id"
          element={<PrivateRoute element={<EditCrudFaq />} />}
        />
        <Route
          exact
          path="/category-faq/tambah-data"
          element={<PrivateRoute element={<CreateCategoryFaq />} />}
        />
        <Route
          exact
          path="/lists-faq/tambah-data"
          element={<PrivateRoute element={<CreateListsFaq />} />}
        />
        <Route
          exact
          path="/lists-faq/edit-data/:id"
          element={<PrivateRoute element={<EditListsFaq />} />}
        />
        <Route
          exact
          path="/category-faq/edit-data/:id"
          element={<PrivateRoute element={<EditCategoryFaq />} />}
        />

        {/* TESTIMONIAL */}
        <Route
          exact
          path="/testimonial"
          element={<PrivateRoute element={<TestimonialPage />} />}
        />
        <Route
          exact
          path="/testimonial/tambah-data"
          element={<PrivateRoute element={<CreateTestimonial />} />}
        />
        <Route
          exact
          path="/parent-testimonial/tambah-data"
          element={<PrivateRoute element={<CreateParentTestimoni />} />}
        />
        <Route
          exact
          path="/testimonial/edit-data/:id"
          element={<PrivateRoute element={<EditTestimonial />} />}
        />
        <Route
          exact
          path="/parent-testimonial/edit-data/:id"
          element={<PrivateRoute element={<EditParentTestimoni />} />}
        />
        {/* Gallery Belajar */}
        <Route
          exact
          path="/gallery-belajar"
          element={<PrivateRoute element={<GalleryBelajarPage />} />}
        />
        <Route
          exact
          path="/gallery-belajar/tambah-data"
          element={<PrivateRoute element={<CreateGalleryBelajar />} />}
        />
        <Route
          exact
          path="/parent-gallery-belajar/tambah-data"
          element={<PrivateRoute element={<CreateParentGalleryBelajar />} />}
        />
        <Route
          exact
          path="/gallery-belajar/edit-data/:id"
          element={<PrivateRoute element={<EditGalleryBelajar />} />}
        />
        <Route
          exact
          path="/parent-gallery-belajar/edit-data/:id"
          element={<PrivateRoute element={<EditParentGalleryBelajar />} />}
        />
        {/* Keunggulan */}
        <Route
          exact
          path="/keunggulan"
          element={<PrivateRoute element={<KeunggulanPage />} />}
        />
        <Route
          exact
          path="/keunggulan/tambah-data"
          element={<PrivateRoute element={<CreateKeunggulan />} />}
        />
        <Route
          exact
          path="/parent-keunggulan/tambah-data"
          element={<PrivateRoute element={<CreateParentKeunggulan />} />}
        />
        <Route
          exact
          path="/keunggulan/edit-data/:id"
          element={<PrivateRoute element={<EditKeunggulan />} />}
        />
        <Route
          exact
          path="/parent-keunggulan/edit-data/:id"
          element={<PrivateRoute element={<EditParentKeunggulan />} />}
        />

        {/* ALUR PENDAFTARAN */}
        <Route
          exact
          path="/pendaftaran"
          element={<PrivateRoute element={<AlurPendaftaranPage />} />}
        />
        <Route
          exact
          path="/pendaftaran/tambah-data"
          element={<PrivateRoute element={<CreatePendaftaran />} />}
        />
        <Route
          exact
          path="/list-pendaftaran/tambah-data"
          element={<PrivateRoute element={<CreateListPendaftaran />} />}
        />
        <Route
          exact
          path="/pendaftaran/edit-data/:id"
          element={<PrivateRoute element={<EditPendaftaran />} />}
        />
        <Route
          exact
          path="/list-pendaftaran/edit-data/:id"
          element={<PrivateRoute element={<EditListPendaftaran />} />}
        />

        {/* CTA FOOTER */}
        <Route
          exact
          path="/cta-footer"
          element={<PrivateRoute element={<FooterCTAPage />} />}
        />
        <Route
          exact
          path="/cta-footer/tambah-data"
          element={<PrivateRoute element={<CreateFooterCTA />} />}
        />
        <Route
          exact
          path="/parent-cta-footer/tambah-data"
          element={<PrivateRoute element={<CreateParentFooterCTA />} />}
        />
        <Route
          exact
          path="/cta-footer/edit-data/:id"
          element={<PrivateRoute element={<EditFooterCTA />} />}
        />
        <Route
          exact
          path="/parent-cta-footer/edit-data/:id"
          element={<PrivateRoute element={<EditParentFooterCTA />} />}
        />

        {/* BOX CTA */}
        <Route
          exact
          path="/box-cta"
          element={<PrivateRoute element={<ReadBoxCTA />} />}
        />
        <Route
          exact
          path="/box-cta/tambah-data"
          element={<PrivateRoute element={<CreateBoxCTA />} />}
        />
        <Route
          exact
          path="/box-cta/edit-data"
          element={<PrivateRoute element={<EditBoxCTA />} />}
        />

        {/* FLOAT CTA */}
        <Route
          exact
          path="/float-cta"
          element={<PrivateRoute element={<ReadFloatCTA />} />}
        />
        <Route
          exact
          path="/float-cta/tambah-data"
          element={<PrivateRoute element={<CreateFloatCTA />} />}
        />
        <Route
          exact
          path="/float-cta/edit-data"
          element={<PrivateRoute element={<EditFloatCTA />} />}
        />

        {/* JUMBOTRON */}
        <Route
          exact
          path="/jumbotron-utama"
          element={<PrivateRoute element={<ReadHeroUtama />} />}
        />
        <Route
          exact
          path="/jumbotron-utama/tambah-data"
          element={<PrivateRoute element={<CreateHeroUtama />} />}
        />
        <Route
          exact
          path="/jumbotron-utama/edit-data/:id"
          element={<PrivateRoute element={<EditHeroUtama />} />}
        />

        {/* JUMBOTRON KOTA */}
        <Route
          exact
          path="/jumbotron-kota"
          element={<PrivateRoute element={<ReadHeroKota />} />}
        />
        <Route
          exact
          path="/jumbotron-kota/tambah-data"
          element={<PrivateRoute element={<CreateHeroKota />} />}
        />
        <Route
          exact
          path="/jumbotron-kota/edit-data/:id"
          element={<PrivateRoute element={<EditHeroKota />} />}
        />

        {/* JUMBOTRON KAB */}
        <Route
          exact
          path="/jumbotron-kabupaten"
          element={<PrivateRoute element={<ReadHeroKab />} />}
        />
        <Route
          exact
          path="/jumbotron-kabupaten/tambah-data"
          element={<PrivateRoute element={<CreateHeroKab />} />}
        />
        <Route
          exact
          path="/jumbotron-kabupaten/edit-data/:id"
          element={<PrivateRoute element={<EditHeroKab />} />}
        />

        {/* JUMBOTRON KEC */}
        <Route
          exact
          path="/jumbotron-kecamatan"
          element={<PrivateRoute element={<ReadHeroKec />} />}
        />
        <Route
          exact
          path="/jumbotron-kecamatan/tambah-data"
          element={<PrivateRoute element={<CreateHeroKec />} />}
        />
        <Route
          exact
          path="/jumbotron-kecamatan/edit-data/:id"
          element={<PrivateRoute element={<EditHeroKec />} />}
        />
        {/* JUMBOTRON KEL */}
        <Route
          exact
          path="/jumbotron-kelurahan"
          element={<PrivateRoute element={<ReadHeroKel />} />}
        />
        <Route
          exact
          path="/jumbotron-kelurahan/tambah-data"
          element={<PrivateRoute element={<CreateHeroKel />} />}
        />
        <Route
          exact
          path="/jumbotron-kelurahan/edit-data/:id"
          element={<PrivateRoute element={<EditHeroKel />} />}
        />

        {/* HALAMAN KOTA */}
        <Route
          exact
          path="/les-privat/:kotaSlug"
          element={<PublicRoute element={<HalamanKota />} />}></Route>
        {/* HALAMAN KAB */}
        <Route
          exact
          path="/bimbel-les-privat/:kabupatenSlug"
          element={<PublicRoute element={<HalamanKab />} />}></Route>
        {/* HALAMAN KEC */}
        <Route
          exact
          path="/bimbel-privat/:kecamatanSlug"
          element={<PublicRoute element={<HalamanKec />} />}></Route>
        {/* HALAMAN KEL */}
        <Route
          exact
          path="/bimbel-di/:kelurahanSlug"
          element={<PublicRoute element={<HalamanKel />} />}></Route>
      </Routes>
    </>
  );
}

export default App;
