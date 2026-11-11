import "./WhenWeNeedTeacher.css";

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

const WhenWeNeedTeacher = () => {
  return (
    <section className="when-we-need-teacher-container">
      {/* =====================================
          SECTION HEADER
      ===================================== */}
      <div className="mytutor-need-heading">
        <h2 className="section-title">Kapan Kita Butuh Guru Les Privat?</h2>

        <div className="mytutor-need-intro">
          <p className="intro-paragraph">
            Pola belajar setiap siswa sangat menentukan performa akademik siswa
            ketika di sekolah. Selain preferensi pada mata pelajaran tertentu,
            faktor guru di sekolah dalam memberikan pembelajaran juga menentukan
            hasil belajar siswa. Ada yang merasa mudah dalam bidang eksak, namun
            kesulitan ketika harus berhadapan dengan hafalan dan pemahaman
            deskriptif.
          </p>

          <p className="intro-paragraph">
            Setiap siswa memiliki strategi dan pendekatan belajar yang berbeda
            yang terkadang selain dari guru di sekolah, memerlukan pendampingan
            belajar di rumah. Hal ini tentu saja bertujuan untuk menciptakan
            pola belajar siswa yang efektif sehingga siswa bisa mengikuti
            pelajaran di sekolah dengan lebih baik dan juga meningkatkan
            kepercayaan dirinya. Jadi sebenarnya kapan kita butuh guru les
            privat?
          </p>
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
          <h3 className="indicator-title">
            Bagi Anda siswa atau orang tua, tanda-tanda berikut bisa menjadi
            acuan:
          </h3>

          <ul className="indicator-list">
            {indicators.map((indicator, index) => (
              <li key={index}>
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
          <p>
            Untuk menjawab dan memberikan solusi atas permasalahan di atas,{" "}
            <span className="highlight-brand">Alfa Privat</span> hadir
            memberikan layanan di area Jakarta dengan cakupan Jakarta Selatan,
            Jakarta Timur, Jakarta Utara, Jakarta Barat, Jakarta Pusat dan area
            sekitar Jakarta yaitu Depok, Tangerang, Tangerang Selatan, Bogor dan
            Bekasi. Untuk Les Privat Online tersedia untuk siswa dari seluruh
            wilayah Indonesia.
          </p>

          <p>
            Komitmen kami adalah memberikan layanan terbaik. Dengan ketersediaan
            tutor yang terseleksi ketat, kami berupaya menjadi tim yang hebat,
            menjadi teman belajar bagi siswa dan mengupayakan ketercapaian
            target yang diinginkan orang tua dengan sepenuh hati. Guru les
            privat yang berkompeten dan layanan yang berkualitas menjadikan{" "}
            <span className="highlight-brand">Alfa Privat</span> pilihan terbaik
            untuk memenuhi kebutuhan les privat Anda. Kami siap mengirimkan
            tutor terbaik dan memberikan layanan les privat yang berkualitas
            untuk Anda dan keluarga.
          </p>

          <p>
            Apapun Sekolahnya, les privatnya di{" "}
            <span className="highlight-brand">Alfa Privat</span> Pilihan Smart
            Siswa Hebat. Les Privat untuk berbagai tingkatan dari TK SD SMP SMA
            OSN TKA SNBT Simak UI Mahasiswa dan Karyawan. Les Privat untuk semua
            mata pelajaran: IPA, IPS, PKn, Matematika, Fisika, Kimia, Biologi,
            Akuntansi, Ekonomi, Sejarah, Geografi, Bahasa Inggris, Bahasa
            Indonesia dan lainnya. Les Privat untuk kurikulum Nasional dan
            Internasional.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhenWeNeedTeacher;
