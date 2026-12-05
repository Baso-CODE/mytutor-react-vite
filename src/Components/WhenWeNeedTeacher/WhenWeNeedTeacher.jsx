import "./WhenWeNeedTeacher.css";

// ==========================================
// LEARNING INDICATORS
// ==========================================

const indicators = [
  "Siswa belum puas dengan prestasi saat ini",
  "Sering mengeluh pelajaran dan tugas-tugas semakin sulit",
  "Keengganan untuk mengerjakan PR",
  "Kegelisahan dan ketakutan yang berlebihan menjelang ulangan dan ujian",
  "Kepercayaan diri menurun",
  "Kehilangan minat belajar",
  "Perasaan ingin menyerah",
  "Tidak mau pergi ke sekolah",
  "Tinggal kelas",
  "Rekomendasi dari guru/konselor di sekolah",
];

// ==========================================
// DETERMINISTIC CONTENT VARIATION
// ==========================================

const getRegionSeed = (region) => {
  return Array.from(region.toLowerCase()).reduce(
    (hash, char) => (Math.imul(31, hash) + char.charCodeAt(0)) >>> 0,
    0,
  );
};

// ==========================================
// DEFAULT HOMEPAGE CONTENT
// ==========================================

const defaultContent = {
  title: "Kapan Kita Butuh Guru Les Privat?",

  introFirst:
    "Pola belajar setiap siswa sangat menentukan performa akademik siswa ketika di sekolah. Selain preferensi pada mata pelajaran tertentu, faktor guru di sekolah dalam memberikan pembelajaran juga menentukan hasil belajar siswa. Ada yang merasa mudah dalam bidang eksak, namun kesulitan ketika harus berhadapan dengan hafalan dan pemahaman deskriptif.",

  introSecond:
    "Setiap siswa memiliki strategi dan pendekatan belajar yang berbeda yang terkadang selain dari guru di sekolah, memerlukan pendampingan belajar di rumah. Hal ini tentu saja bertujuan untuk menciptakan pola belajar siswa yang efektif sehingga siswa bisa mengikuti pelajaran di sekolah dengan lebih baik dan juga meningkatkan kepercayaan dirinya. Jadi sebenarnya kapan kita butuh guru les privat?",

  indicatorTitle:
    "Bagi Anda siswa atau orang tua, tanda-tanda berikut bisa menjadi acuan:",
};

// ==========================================
// REGIONAL CONTENT GENERATOR
// ==========================================

const getRegionalContent = (regionName) => {
  return [
    {
      title: `Kapan Siswa di ${regionName} Membutuhkan Guru Les Privat?`,

      introFirst: `Setiap siswa di ${regionName} memiliki kemampuan, karakter, dan pola belajar yang berbeda. Sebagian siswa dapat memahami materi sekolah dengan mudah, sementara sebagian lainnya membutuhkan waktu dan pendekatan pembelajaran tambahan, terutama ketika menghadapi mata pelajaran yang dianggap sulit.`,

      introSecond:
        "Pendampingan bersama guru les privat dapat menjadi salah satu pilihan untuk membantu siswa memahami materi secara bertahap, membangun kebiasaan belajar yang lebih efektif, dan meningkatkan kepercayaan diri dalam menghadapi tugas maupun ujian sekolah.",

      indicatorTitle:
        "Berikut beberapa tanda bahwa siswa mungkin membutuhkan pendampingan belajar tambahan:",

      solutionIntro: `Bagi orang tua dan siswa di ${regionName} yang sedang mencari pendampingan akademik,`,
    },
    {
      title: `Tanda Anak Membutuhkan Les Privat di ${regionName}`,

      introFirst: `Orang tua di ${regionName} dapat memperhatikan perubahan kebiasaan belajar anak untuk mengetahui apakah pembelajaran di sekolah sudah mencukupi kebutuhannya. Kesulitan memahami materi, menurunnya motivasi, dan kurangnya kepercayaan diri dapat menjadi alasan untuk mengevaluasi pendekatan belajar anak.`,

      introSecond:
        "Guru les privat dapat membantu memberikan pendampingan yang lebih personal sesuai kemampuan siswa. Dengan pendekatan yang tepat, siswa memperoleh kesempatan untuk bertanya, mengulang materi, dan mempelajari konsep yang belum dipahami.",

      indicatorTitle:
        "Kenali beberapa kondisi yang dapat menjadi pertimbangan untuk memberikan pendampingan belajar:",

      solutionIntro: `Untuk membantu orang tua merencanakan kebutuhan belajar anak di ${regionName},`,
    },
    {
      title: `Pentingnya Pendampingan Guru Les Privat bagi Siswa di ${regionName}`,

      introFirst: `Kebutuhan akademik siswa di ${regionName} dapat berbeda berdasarkan jenjang pendidikan, penguasaan materi, dan target pembelajaran. Siswa yang mengalami kesulitan pada mata pelajaran tertentu mungkin membutuhkan strategi belajar yang berbeda dari pembelajaran reguler di sekolah.`,

      introSecond:
        "Pendampingan belajar secara individual memberikan ruang bagi siswa untuk mempelajari materi sesuai kecepatannya sendiri. Orang tua juga dapat mempertimbangkan bantuan guru les privat ketika anak membutuhkan persiapan ujian atau penguatan pemahaman konsep dasar.",

      indicatorTitle:
        "Beberapa indikator berikut dapat membantu orang tua mengevaluasi kebutuhan belajar anak:",

      solutionIntro: `Dalam menentukan pilihan pendampingan belajar bagi siswa di ${regionName},`,
    },
    {
      title: `Apakah Anak Anda Membutuhkan Guru Les Privat di ${regionName}?`,

      introFirst: `Bagi keluarga di ${regionName}, menentukan kebutuhan les privat sebaiknya dimulai dengan memahami tantangan belajar anak. Nilai akademik bukan satu-satunya pertimbangan karena kenyamanan belajar, motivasi, dan kemampuan memahami materi juga memiliki peran penting.`,

      introSecond:
        "Guru les privat dapat menjadi pendamping tambahan untuk membantu siswa menemukan cara belajar yang lebih sesuai. Pembelajaran dapat difokuskan pada materi yang belum dikuasai, latihan soal, maupun persiapan menghadapi evaluasi akademik.",

      indicatorTitle:
        "Perhatikan tanda-tanda berikut sebelum menentukan kebutuhan pendampingan belajar:",

      solutionIntro: `Apabila Anda sedang mempertimbangkan program les privat untuk anak di ${regionName},`,
    },
    {
      title: `Memahami Kebutuhan Les Privat untuk Siswa di ${regionName}`,

      introFirst: `Siswa di ${regionName} dapat menghadapi berbagai tantangan akademik, mulai dari kesulitan mengikuti materi sekolah hingga mempersiapkan ujian. Perbedaan kemampuan dan karakter belajar membuat pendekatan yang berhasil untuk satu siswa belum tentu sesuai untuk siswa lainnya.`,

      introSecond:
        "Les privat dapat dipertimbangkan sebagai pelengkap pembelajaran di sekolah. Pendampingan yang terarah membantu siswa mengidentifikasi kesulitan belajar, memperkuat pemahaman, serta mengembangkan strategi belajar yang sesuai dengan kebutuhannya.",

      indicatorTitle:
        "Berikut kondisi yang perlu diperhatikan ketika mengevaluasi kebutuhan belajar siswa:",

      solutionIntro: `Sebagai referensi pilihan program pembelajaran untuk keluarga di ${regionName},`,
    },
  ];
};

// ==========================================
// COMPONENT
// ==========================================

const WhenWeNeedTeacher = ({ wilayah = "" }) => {
  // NORMALIZE REGION NAME
  const regionName = typeof wilayah === "string" ? wilayah.trim() : "";

  const hasRegion = regionName.length > 0;

  // SELECT DETERMINISTIC CONTENT
  const regionalContent = hasRegion ? getRegionalContent(regionName) : [];

  const selectedContent = hasRegion
    ? regionalContent[
        getRegionSeed(`${regionName}-when-we-need-teacher`) %
          regionalContent.length
      ]
    : defaultContent;

  return (
    <section className="when-we-need-teacher-container">
      {/* =====================================
          DYNAMIC SECTION HEADER
      ===================================== */}

      <div className="mytutor-need-heading">
        <h2 className="section-title">{selectedContent.title}</h2>

        <div className="mytutor-need-intro">
          <p className="intro-paragraph">{selectedContent.introFirst}</p>

          <p className="intro-paragraph">{selectedContent.introSecond}</p>
        </div>
      </div>

      {/* =====================================
          INDICATOR LIQUID GLASS PANEL
      ===================================== */}

      <div className="needs-indicator-section">
        {/* GLASS REFLECTION */}
        <span className="mytutor-need-glass-reflection" aria-hidden="true" />

        {/* TOP EDGE HIGHLIGHT */}
        <span className="mytutor-need-glass-edge" aria-hidden="true" />

        <div className="mytutor-need-panel-content">
          <h3 className="indicator-title">{selectedContent.indicatorTitle}</h3>

          <ul className="indicator-list">
            {indicators.map((indicator) => (
              <li key={indicator}>
                {/* BLUE LIQUID GLASS CHECK ICON */}
                <span className="mytutor-need-check-glass" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round">
                    <path d="m5 12 4 4L19 6" />
                  </svg>
                </span>

                <span className="mytutor-need-indicator-text">{indicator}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* =====================================
          SOLUTION LIQUID GLASS PANEL
      ===================================== */}

      <div className="solution-section">
        {/* GLASS REFLECTION */}
        <span className="mytutor-need-solution-reflection" aria-hidden="true" />

        {/* TOP LIGHT EDGE */}
        <span className="mytutor-need-solution-edge" aria-hidden="true" />

        <div className="mytutor-need-solution-content">
          {/* REGIONAL SOLUTION HEADING */}
          {hasRegion && (
            <h3 className="mytutor-need-solution-title">
              Solusi Pendampingan Belajar untuk Siswa di {regionName}
            </h3>
          )}

          {/* SERVICE COVERAGE */}
          {hasRegion ? (
            <p>
              {selectedContent.solutionIntro}{" "}
              <span className="highlight-brand">Alfa Privat</span> menyediakan
              pilihan program pendampingan akademik. Layanan les privat tatap
              muka mencakup Jakarta Selatan, Jakarta Timur, Jakarta Utara,
              Jakarta Barat, Jakarta Pusat, Depok, Tangerang, Tangerang Selatan,
              Bogor, dan Bekasi. Sementara itu, program les privat online
              tersedia bagi siswa di {regionName} dan berbagai wilayah
              Indonesia. Ketersediaan tutor tatap muka dapat dikonsultasikan
              berdasarkan lokasi siswa.
            </p>
          ) : (
            <p>
              Untuk menjawab dan memberikan solusi atas permasalahan di atas,{" "}
              <span className="highlight-brand">Alfa Privat</span> hadir
              memberikan layanan di area Jakarta dengan cakupan Jakarta Selatan,
              Jakarta Timur, Jakarta Utara, Jakarta Barat, Jakarta Pusat dan
              area sekitar Jakarta yaitu Depok, Tangerang, Tangerang Selatan,
              Bogor dan Bekasi. Untuk Les Privat Online tersedia untuk siswa
              dari seluruh wilayah Indonesia.
            </p>
          )}

          {/* SERVICE COMMITMENT */}
          <p>
            Komitmen kami adalah memberikan layanan terbaik. Dengan ketersediaan
            tutor yang terseleksi ketat, kami berupaya menjadi tim yang hebat,
            menjadi teman belajar bagi siswa dan mengupayakan ketercapaian
            target yang diinginkan orang tua dengan sepenuh hati. Guru les
            privat yang berkompeten dan layanan yang berkualitas menjadikan{" "}
            <span className="highlight-brand">Alfa Privat</span> pilihan terbaik
            untuk memenuhi kebutuhan les privat Anda. Kami siap membantu Anda
            memilih tutor dan program pembelajaran yang sesuai dengan kebutuhan
            akademik siswa.
          </p>

          {/* PROGRAM AND CURRICULUM */}
          <p>
            Apapun Sekolahnya, les privatnya di{" "}
            <span className="highlight-brand">Alfa Privat</span> Pilihan Smart
            Siswa Hebat. Les Privat untuk berbagai tingkatan dari TK, SD, SMP,
            SMA, OSN, TKA, SNBT, SIMAK UI, Mahasiswa dan Karyawan. Les Privat
            untuk semua mata pelajaran: IPA, IPS, PKn, Matematika, Fisika,
            Kimia, Biologi, Akuntansi, Ekonomi, Sejarah, Geografi, Bahasa
            Inggris, Bahasa Indonesia dan lainnya. Les Privat untuk kurikulum
            Nasional dan Internasional.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhenWeNeedTeacher;
