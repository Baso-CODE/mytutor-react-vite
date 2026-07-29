import Cookies from "js-cookie";
import { lazy, Suspense, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Route, Routes } from "react-router-dom";
import Analytics from "./Analytics";
import "./App.css";
import { baseUrl } from "./Dashboard/utils/config";
import { fetchContactCs } from "./lib/features/contactCsSlice";
import { loginAction, logoutAction } from "./lib/features/userSlice";

// Helper
const PrivateRoute = lazy(() => import("./Dashboard/Helper/PrivateRouter"));
const PublicRoute = lazy(() => import("./Dashboard/Helper/PublicRouter"));

// Public pages
const Home = lazy(() => import("./Home/Home"));
const HalamanKota = lazy(() => import("./Halaman/HalamanKota/HalamanKota"));
const HalamanKab = lazy(() => import("./Halaman/HalamanKab/HalamanKab"));
const HalamanKec = lazy(() => import("./Halaman/HalamanKec/HalamanKec"));
const HalamanKel = lazy(() => import("./Halaman/HalamanKel/HalamanKel"));

// Dashboard
const Login = lazy(() => import("./Dashboard/Login/Login"));
const Dashboard = lazy(() => import("./Dashboard/Dashboard"));

// Statistik
const ReadStatistik = lazy(() => import("./Dashboard/Statistik/ReadStatistik"));
const CreateStatistik = lazy(
  () => import("./Dashboard/Statistik/CreateStatistik"),
);
const EditStatistik = lazy(() => import("./Dashboard/Statistik/EditStatistik"));

// Logo Asal Sekolah
const ReadLogoAsalSekolah = lazy(
  () => import("./Dashboard/LogoAsalSekolah/ReadLogoAsalSekolah"),
);
const CreateLogoAsalSekolah = lazy(
  () => import("./Dashboard/LogoAsalSekolah/CreateLogoAsalSekolah"),
);
const EditLogoAsalSekolah = lazy(
  () => import("./Dashboard/LogoAsalSekolah/EditLogoAsalSekolah"),
);

// About Alfa
const ReadAboutAlfa = lazy(() => import("./Dashboard/AboutAlfa/ReadAboutAlfa"));
const CreateAboutAlfa = lazy(
  () => import("./Dashboard/AboutAlfa/CreateAboutAlfa"),
);
const EditAboutAlfa = lazy(() => import("./Dashboard/AboutAlfa/EditAboutAlfa"));

// Sistem Belajar
const SistemBelajarPage = lazy(
  () => import("./Dashboard/SistemBelajar/SistemBelajarPage/SistemBelajarPage"),
);
const CreateSistemBelajar = lazy(
  () => import("./Dashboard/SistemBelajar/CreateSistemBelajar"),
);
const EditSistemBelajar = lazy(
  () => import("./Dashboard/SistemBelajar/EditSistemBelajar"),
);
const CreateCategorySistemBelajar = lazy(
  () => import("./Dashboard/SistemBelajar/CreateCategorySistemBelajar"),
);
const EditCategorySistemBelajar = lazy(
  () => import("./Dashboard/SistemBelajar/EditCategorySistemBelajar"),
);

// List Sekolah
const ReadListSekolah = lazy(
  () => import("./Dashboard/ListSekolah/ReadListSekolah"),
);
const CreateListSekolah = lazy(
  () => import("./Dashboard/ListSekolah/CreateListSekolah"),
);
const EditListSekolah = lazy(
  () => import("./Dashboard/ListSekolah/EditListSekolah"),
);

// Kurikulum
const ReadKurikulum = lazy(() => import("./Dashboard/Kurikulum/ReadKurikulum"));
const CreateKurikulum = lazy(
  () => import("./Dashboard/Kurikulum/CreateKurikulum"),
);
const EditKurikulum = lazy(() => import("./Dashboard/Kurikulum/EditKurikulum"));

// Mata Pelajaran
const MataPelajaranPage = lazy(
  () => import("./Dashboard/MataPelajaran/MataPelajaranPage/MataPelajaranPage"),
);
const CreateMataPelajaran = lazy(
  () => import("./Dashboard/MataPelajaran/CreateMataPelajaran"),
);
const EditMataPelajaran = lazy(
  () => import("./Dashboard/MataPelajaran/EditMataPelajaran"),
);
const CreateParentMataPelajaran = lazy(
  () => import("./Dashboard/MataPelajaran/CreateParentMataPelajaran"),
);
const EditParentMataPelajaran = lazy(
  () => import("./Dashboard/MataPelajaran/EditParentMataPelajaran"),
);

// Alasan Alfa
const AlasanAlfaPage = lazy(
  () => import("./Dashboard/AlasanAlfa/AlasanAlfaPage/AlasanAlfaPage"),
);
const CreateAlasanAlfa = lazy(
  () => import("./Dashboard/AlasanAlfa/CreateAlasanAlfa"),
);
const EditAlasanAlfa = lazy(
  () => import("./Dashboard/AlasanAlfa/EditAlasanAlfa"),
);
const CreateListAlasanAlfa = lazy(
  () => import("./Dashboard/AlasanAlfa/CreateListAlasanAlfa"),
);
const UpdateListAlasanAlfa = lazy(
  () => import("./Dashboard/AlasanAlfa/EditListAlasanAlfa"),
);

// Master Teacher
const MasterTeacherPage = lazy(
  () => import("./Dashboard/MasterTeacher/MasterTeacherPage/MasterTeacherPage"),
);
const CreateMasterTeacher = lazy(
  () => import("./Dashboard/MasterTeacher/CreateMasterTeacher"),
);
const EditMasterTeacher = lazy(
  () => import("./Dashboard/MasterTeacher/EditMasterTeacher"),
);
const CreateGrade = lazy(() => import("./Dashboard/MasterTeacher/CreateGrade"));
const EditGrade = lazy(() => import("./Dashboard/MasterTeacher/EditGrade"));

// FAQ
const FaqPage = lazy(() => import("./Dashboard/CrudFaq/FaqPage/FaqPage"));
const CreateCrudFaq = lazy(() => import("./Dashboard/CrudFaq/CreateCrudFaq"));
const EditCrudFaq = lazy(() => import("./Dashboard/CrudFaq/EditCrudFaq"));
const CreateCategoryFaq = lazy(
  () => import("./Dashboard/CrudFaq/CreateCategoryFaq"),
);
const EditCategoryFaq = lazy(
  () => import("./Dashboard/CrudFaq/EditCategoryFaq"),
);
const CreateListsFaq = lazy(() => import("./Dashboard/CrudFaq/CreateListFaq"));
const EditListsFaq = lazy(() => import("./Dashboard/CrudFaq/EditListFaq"));

// Testimonial
const TestimonialPage = lazy(
  () => import("./Dashboard/Testimonial/TestimonialPage/TestimonialPage"),
);
const CreateTestimonial = lazy(
  () => import("./Dashboard/Testimonial/CreateTestimonial"),
);
const EditTestimonial = lazy(
  () => import("./Dashboard/Testimonial/EditTestimonial"),
);
const CreateParentTestimoni = lazy(
  () => import("./Dashboard/Testimonial/CreateParentTestimoni"),
);
const EditParentTestimoni = lazy(
  () => import("./Dashboard/Testimonial/EditParentTestimoni"),
);

// Gallery Belajar
const GalleryBelajarPage = lazy(
  () =>
    import("./Dashboard/GalleryBelajar/GalleryBelajarPage/GalleryBelajarPage"),
);
const CreateGalleryBelajar = lazy(
  () => import("./Dashboard/GalleryBelajar/CreateGalleryBelajar"),
);
const EditGalleryBelajar = lazy(
  () => import("./Dashboard/GalleryBelajar/EditGalleryBelajar"),
);
const CreateParentGalleryBelajar = lazy(
  () => import("./Dashboard/GalleryBelajar/CreateParentGalleryBelajar"),
);
const EditParentGalleryBelajar = lazy(
  () => import("./Dashboard/GalleryBelajar/EditParentGalleryBelajar"),
);

// Keunggulan
const KeunggulanPage = lazy(
  () => import("./Dashboard/Keunggulan/KeunggulanPage/KeunggulanPage"),
);
const CreateKeunggulan = lazy(
  () => import("./Dashboard/Keunggulan/CreateKeuggulan"),
);
const EditKeunggulan = lazy(
  () => import("./Dashboard/Keunggulan/EditKeunggulan"),
);
const CreateParentKeunggulan = lazy(
  () => import("./Dashboard/Keunggulan/CreateParentKeunggulan"),
);
const EditParentKeunggulan = lazy(
  () => import("./Dashboard/Keunggulan/EditParentKeunggulan"),
);

// Pendaftaran
const AlurPendaftaranPage = lazy(
  () =>
    import("./Dashboard/Pendaftaran/AlurPendaftaranPage/AlurPendaftaranPage"),
);
const CreatePendaftaran = lazy(
  () => import("./Dashboard/Pendaftaran/CreatePendaftaran"),
);
const EditPendaftaran = lazy(
  () => import("./Dashboard/Pendaftaran/EditPendaftaran"),
);
const CreateListPendaftaran = lazy(
  () => import("./Dashboard/Pendaftaran/CreateListPendaftaran"),
);
const EditListPendaftaran = lazy(
  () => import("./Dashboard/Pendaftaran/EditListPendaftaran"),
);

// CTA Footer
const FooterCTAPage = lazy(
  () => import("./Dashboard/Cta/FooterCTA/FooterCTAPage/FooterCTAPage"),
);
const CreateFooterCTA = lazy(
  () => import("./Dashboard/Cta/FooterCTA/CreateFooterCTA"),
);
const EditFooterCTA = lazy(
  () => import("./Dashboard/Cta/FooterCTA/EditFooterCTA"),
);
const CreateParentFooterCTA = lazy(
  () => import("./Dashboard/Cta/FooterCTA/CreateParentFooterCTA"),
);
const EditParentFooterCTA = lazy(
  () => import("./Dashboard/Cta/FooterCTA/EditParentFooterCTA"),
);

// Box CTA
const ReadBoxCTA = lazy(() => import("./Dashboard/Cta/BoxCTA/ReadBoxCTA"));
const CreateBoxCTA = lazy(() => import("./Dashboard/Cta/BoxCTA/CreateBoxCTA"));
const EditBoxCTA = lazy(() => import("./Dashboard/Cta/BoxCTA/EditBoxCTA"));

// Float CTA
const ReadFloatCTA = lazy(
  () => import("./Dashboard/Cta/FloatCTA/ReadFloatCTA"),
);
const CreateFloatCTA = lazy(
  () => import("./Dashboard/Cta/FloatCTA/CreateFloatCTA"),
);
const EditFloatCTA = lazy(
  () => import("./Dashboard/Cta/FloatCTA/EditFloatCTA"),
);

// Hero / Jumbotron
const ReadHeroUtama = lazy(
  () => import("./Dashboard/Hero/HeroUtama/ReadHeroUtama"),
);
const CreateHeroUtama = lazy(
  () => import("./Dashboard/Hero/HeroUtama/CreateHeroUtama"),
);
const EditHeroUtama = lazy(
  () => import("./Dashboard/Hero/HeroUtama/EditHeroUtama"),
);
const ReadHeroKota = lazy(
  () => import("./Dashboard/Hero/HeroKota/ReadHeroKota"),
);
const CreateHeroKota = lazy(
  () => import("./Dashboard/Hero/HeroKota/CreateHeroKota"),
);
const EditHeroKota = lazy(
  () => import("./Dashboard/Hero/HeroKota/EditHeroKota"),
);
const ReadHeroKab = lazy(() => import("./Dashboard/Hero/HeroKab/ReadHeroKab"));
const CreateHeroKab = lazy(
  () => import("./Dashboard/Hero/HeroKab/CreateHeroKab"),
);
const EditHeroKab = lazy(() => import("./Dashboard/Hero/HeroKab/EditHeroKab"));
const ReadHeroKec = lazy(() => import("./Dashboard/Hero/HeroKec/ReadHeroKec"));
const CreateHeroKec = lazy(
  () => import("./Dashboard/Hero/HeroKec/CreateHeroKec"),
);
const EditHeroKec = lazy(() => import("./Dashboard/Hero/HeroKec/EditHeroKec"));
const ReadHeroKel = lazy(() => import("./Dashboard/Hero/HeroKel/ReadHeroKel"));
const CreateHeroKel = lazy(
  () => import("./Dashboard/Hero/HeroKel/CreateHeroKel"),
);
const EditHeroKel = lazy(() => import("./Dashboard/Hero/HeroKel/EditHeroKel"));

// Loading fallback
const PageLoader = () => (
  <div
    style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
    }}>
    <span>Memuat...</span>
  </div>
);

function App() {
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
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!response.ok) throw new Error("Keep login failed.");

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

  return (
    <>
      <Analytics />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* PUBLIC */}
          <Route path="/" element={<PublicRoute element={<Home />} />} />
          <Route path="/login" element={<PublicRoute element={<Login />} />} />
          <Route
            path="/les-privat/:kotaSlug"
            element={<PublicRoute element={<HalamanKota />} />}
          />
          <Route
            path="/bimbel-les-privat/:kabupatenSlug"
            element={<PublicRoute element={<HalamanKab />} />}
          />
          <Route
            path="/bimbel-privat/:kecamatanSlug"
            element={<PublicRoute element={<HalamanKec />} />}
          />
          <Route
            path="/bimbel-di/:kelurahanSlug"
            element={<PublicRoute element={<HalamanKel />} />}
          />

          {/* DASHBOARD */}
          <Route
            path="/dashboard"
            element={<PrivateRoute element={<Dashboard />} />}
          />

          {/* STATISTIK */}
          <Route
            path="/statistik"
            element={<PrivateRoute element={<ReadStatistik />} />}
          />
          <Route
            path="/statistik/tambah-data"
            element={<PrivateRoute element={<CreateStatistik />} />}
          />
          <Route
            path="/statistik/edit-data/:id"
            element={<PrivateRoute element={<EditStatistik />} />}
          />

          {/* LOGO ASAL SEKOLAH */}
          <Route
            path="/asal-sekolah-siswa"
            element={<PrivateRoute element={<ReadLogoAsalSekolah />} />}
          />
          <Route
            path="/asal-sekolah-siswa/tambah-data"
            element={<PrivateRoute element={<CreateLogoAsalSekolah />} />}
          />
          <Route
            path="/asal-sekolah-siswa/edit-data/:id"
            element={<PrivateRoute element={<EditLogoAsalSekolah />} />}
          />

          {/* ABOUT ALFA */}
          <Route
            path="/about-alfa"
            element={<PrivateRoute element={<ReadAboutAlfa />} />}
          />
          <Route
            path="/about-alfa/tambah-data"
            element={<PrivateRoute element={<CreateAboutAlfa />} />}
          />
          <Route
            path="/about-alfa/edit-data/:id"
            element={<PrivateRoute element={<EditAboutAlfa />} />}
          />

          {/* SISTEM BELAJAR */}
          <Route
            path="/sistem-belajar"
            element={<PrivateRoute element={<SistemBelajarPage />} />}
          />
          <Route
            path="/sistem-belajar/tambah-data"
            element={<PrivateRoute element={<CreateSistemBelajar />} />}
          />
          <Route
            path="/sistem-belajar/edit-data/:id"
            element={<PrivateRoute element={<EditSistemBelajar />} />}
          />
          <Route
            path="/category-sistem-belajar/tambah-data/"
            element={<PrivateRoute element={<CreateCategorySistemBelajar />} />}
          />
          <Route
            path="/category-sistem-belajar/edit-data/:id"
            element={<PrivateRoute element={<EditCategorySistemBelajar />} />}
          />

          {/* LIST SEKOLAH */}
          <Route
            path="/list-sekolah"
            element={<PrivateRoute element={<ReadListSekolah />} />}
          />
          <Route
            path="/list-sekolah/tambah-data"
            element={<PrivateRoute element={<CreateListSekolah />} />}
          />
          <Route
            path="/list-sekolah/edit-data/:id"
            element={<PrivateRoute element={<EditListSekolah />} />}
          />

          {/* KURIKULUM */}
          <Route
            path="/kurikulum"
            element={<PrivateRoute element={<ReadKurikulum />} />}
          />
          <Route
            path="/kurikulum/tambah-data"
            element={<PrivateRoute element={<CreateKurikulum />} />}
          />
          <Route
            path="/kurikulum/edit-data/:id"
            element={<PrivateRoute element={<EditKurikulum />} />}
          />

          {/* MATA PELAJARAN */}
          <Route
            path="/mata-pelajaran"
            element={<PrivateRoute element={<MataPelajaranPage />} />}
          />
          <Route
            path="/mata-pelajaran/tambah-data"
            element={<PrivateRoute element={<CreateMataPelajaran />} />}
          />
          <Route
            path="/parent-mata-pelajaran/tambah-data"
            element={<PrivateRoute element={<CreateParentMataPelajaran />} />}
          />
          <Route
            path="/mata-pelajaran/edit-data/:id"
            element={<PrivateRoute element={<EditMataPelajaran />} />}
          />
          <Route
            path="/parent-mata-pelajaran/edit-data/:id"
            element={<PrivateRoute element={<EditParentMataPelajaran />} />}
          />

          {/* ALASAN ALFA */}
          <Route
            path="/alasan"
            element={<PrivateRoute element={<AlasanAlfaPage />} />}
          />
          <Route
            path="/alasan/tambah-data"
            element={<PrivateRoute element={<CreateAlasanAlfa />} />}
          />
          <Route
            path="/alasan/edit-data/:id"
            element={<PrivateRoute element={<EditAlasanAlfa />} />}
          />
          <Route
            path="/list-alasan/tambah-data"
            element={<PrivateRoute element={<CreateListAlasanAlfa />} />}
          />
          <Route
            path="/list-alasan/edit-data/:id"
            element={<PrivateRoute element={<UpdateListAlasanAlfa />} />}
          />

          {/* MASTER TEACHER */}
          <Route
            path="/master-teacher"
            element={<PrivateRoute element={<MasterTeacherPage />} />}
          />
          <Route
            path="/master-teacher/tambah-data"
            element={<PrivateRoute element={<CreateMasterTeacher />} />}
          />
          <Route
            path="/master-teacher/edit-data/:id"
            element={<PrivateRoute element={<EditMasterTeacher />} />}
          />
          <Route
            path="/grades-master-teacher/tambah-data/"
            element={<PrivateRoute element={<CreateGrade />} />}
          />
          <Route
            path="/grades-master-teacher/edit-data/:id"
            element={<PrivateRoute element={<EditGrade />} />}
          />

          {/* FAQ */}
          <Route path="/faq" element={<PrivateRoute element={<FaqPage />} />} />
          <Route
            path="/faq/tambah-data"
            element={<PrivateRoute element={<CreateCrudFaq />} />}
          />
          <Route
            path="/faq/edit-data/:id"
            element={<PrivateRoute element={<EditCrudFaq />} />}
          />
          <Route
            path="/category-faq/tambah-data"
            element={<PrivateRoute element={<CreateCategoryFaq />} />}
          />
          <Route
            path="/category-faq/edit-data/:id"
            element={<PrivateRoute element={<EditCategoryFaq />} />}
          />
          <Route
            path="/lists-faq/tambah-data"
            element={<PrivateRoute element={<CreateListsFaq />} />}
          />
          <Route
            path="/lists-faq/edit-data/:id"
            element={<PrivateRoute element={<EditListsFaq />} />}
          />

          {/* TESTIMONIAL */}
          <Route
            path="/testimonial"
            element={<PrivateRoute element={<TestimonialPage />} />}
          />
          <Route
            path="/testimonial/tambah-data"
            element={<PrivateRoute element={<CreateTestimonial />} />}
          />
          <Route
            path="/parent-testimonial/tambah-data"
            element={<PrivateRoute element={<CreateParentTestimoni />} />}
          />
          <Route
            path="/testimonial/edit-data/:id"
            element={<PrivateRoute element={<EditTestimonial />} />}
          />
          <Route
            path="/parent-testimonial/edit-data/:id"
            element={<PrivateRoute element={<EditParentTestimoni />} />}
          />

          {/* GALLERY BELAJAR */}
          <Route
            path="/gallery-belajar"
            element={<PrivateRoute element={<GalleryBelajarPage />} />}
          />
          <Route
            path="/gallery-belajar/tambah-data"
            element={<PrivateRoute element={<CreateGalleryBelajar />} />}
          />
          <Route
            path="/parent-gallery-belajar/tambah-data"
            element={<PrivateRoute element={<CreateParentGalleryBelajar />} />}
          />
          <Route
            path="/gallery-belajar/edit-data/:id"
            element={<PrivateRoute element={<EditGalleryBelajar />} />}
          />
          <Route
            path="/parent-gallery-belajar/edit-data/:id"
            element={<PrivateRoute element={<EditParentGalleryBelajar />} />}
          />

          {/* KEUNGGULAN */}
          <Route
            path="/keunggulan"
            element={<PrivateRoute element={<KeunggulanPage />} />}
          />
          <Route
            path="/keunggulan/tambah-data"
            element={<PrivateRoute element={<CreateKeunggulan />} />}
          />
          <Route
            path="/parent-keunggulan/tambah-data"
            element={<PrivateRoute element={<CreateParentKeunggulan />} />}
          />
          <Route
            path="/keunggulan/edit-data/:id"
            element={<PrivateRoute element={<EditKeunggulan />} />}
          />
          <Route
            path="/parent-keunggulan/edit-data/:id"
            element={<PrivateRoute element={<EditParentKeunggulan />} />}
          />

          {/* PENDAFTARAN */}
          <Route
            path="/pendaftaran"
            element={<PrivateRoute element={<AlurPendaftaranPage />} />}
          />
          <Route
            path="/pendaftaran/tambah-data"
            element={<PrivateRoute element={<CreatePendaftaran />} />}
          />
          <Route
            path="/list-pendaftaran/tambah-data"
            element={<PrivateRoute element={<CreateListPendaftaran />} />}
          />
          <Route
            path="/pendaftaran/edit-data/:id"
            element={<PrivateRoute element={<EditPendaftaran />} />}
          />
          <Route
            path="/list-pendaftaran/edit-data/:id"
            element={<PrivateRoute element={<EditListPendaftaran />} />}
          />

          {/* CTA FOOTER */}
          <Route
            path="/cta-footer"
            element={<PrivateRoute element={<FooterCTAPage />} />}
          />
          <Route
            path="/cta-footer/tambah-data"
            element={<PrivateRoute element={<CreateFooterCTA />} />}
          />
          <Route
            path="/parent-cta-footer/tambah-data"
            element={<PrivateRoute element={<CreateParentFooterCTA />} />}
          />
          <Route
            path="/cta-footer/edit-data/:id"
            element={<PrivateRoute element={<EditFooterCTA />} />}
          />
          <Route
            path="/parent-cta-footer/edit-data/:id"
            element={<PrivateRoute element={<EditParentFooterCTA />} />}
          />

          {/* BOX CTA */}
          <Route
            path="/box-cta"
            element={<PrivateRoute element={<ReadBoxCTA />} />}
          />
          <Route
            path="/box-cta/tambah-data"
            element={<PrivateRoute element={<CreateBoxCTA />} />}
          />
          <Route
            path="/box-cta/edit-data"
            element={<PrivateRoute element={<EditBoxCTA />} />}
          />

          {/* FLOAT CTA */}
          <Route
            path="/float-cta"
            element={<PrivateRoute element={<ReadFloatCTA />} />}
          />
          <Route
            path="/float-cta/tambah-data"
            element={<PrivateRoute element={<CreateFloatCTA />} />}
          />
          <Route
            path="/float-cta/edit-data"
            element={<PrivateRoute element={<EditFloatCTA />} />}
          />

          {/* JUMBOTRON */}
          <Route
            path="/jumbotron-utama"
            element={<PrivateRoute element={<ReadHeroUtama />} />}
          />
          <Route
            path="/jumbotron-utama/tambah-data"
            element={<PrivateRoute element={<CreateHeroUtama />} />}
          />
          <Route
            path="/jumbotron-utama/edit-data/:id"
            element={<PrivateRoute element={<EditHeroUtama />} />}
          />
          <Route
            path="/jumbotron-kota"
            element={<PrivateRoute element={<ReadHeroKota />} />}
          />
          <Route
            path="/jumbotron-kota/tambah-data"
            element={<PrivateRoute element={<CreateHeroKota />} />}
          />
          <Route
            path="/jumbotron-kota/edit-data/:id"
            element={<PrivateRoute element={<EditHeroKota />} />}
          />
          <Route
            path="/jumbotron-kabupaten"
            element={<PrivateRoute element={<ReadHeroKab />} />}
          />
          <Route
            path="/jumbotron-kabupaten/tambah-data"
            element={<PrivateRoute element={<CreateHeroKab />} />}
          />
          <Route
            path="/jumbotron-kabupaten/edit-data/:id"
            element={<PrivateRoute element={<EditHeroKab />} />}
          />
          <Route
            path="/jumbotron-kecamatan"
            element={<PrivateRoute element={<ReadHeroKec />} />}
          />
          <Route
            path="/jumbotron-kecamatan/tambah-data"
            element={<PrivateRoute element={<CreateHeroKec />} />}
          />
          <Route
            path="/jumbotron-kecamatan/edit-data/:id"
            element={<PrivateRoute element={<EditHeroKec />} />}
          />
          <Route
            path="/jumbotron-kelurahan"
            element={<PrivateRoute element={<ReadHeroKel />} />}
          />
          <Route
            path="/jumbotron-kelurahan/tambah-data"
            element={<PrivateRoute element={<CreateHeroKel />} />}
          />
          <Route
            path="/jumbotron-kelurahan/edit-data/:id"
            element={<PrivateRoute element={<EditHeroKel />} />}
          />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
