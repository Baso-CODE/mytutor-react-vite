import { useSyncExternalStore } from "react";

import { ctaBottomListDummy } from "../../data/ctaBottomListDummy";
import "./ProgramBelajar.css";

// ==========================================
// PROGRAM DATA — EXISTING
// ==========================================

const programData = [
  { id: 1, image: "/images/program/tk-paud.webp", alt: "Les Privat TK/PAUD" },
  { id: 2, image: "/images/program/sd.webp", alt: "Les Privat SD" },
  { id: 3, image: "/images/program/smp.webp", alt: "Les Privat SMP" },
  {
    id: 4,
    image: "/images/program/sma.webp",
    alt: "Les Privat SMA",
    link: "/les-privat-sma",
  },
  {
    id: 5,
    image: "/images/program/sekolah-internasional.webp",
    alt: "Les Privat Sekolah Internasional",
  },
  { id: 6, image: "/images/program/ptn.webp", alt: "Les Privat Masuk PTN" },
  {
    id: 7,
    image: "/images/program/mahasiswa.webp",
    alt: "Les Privat Mahasiswa",
  },
  {
    id: 8,
    image: "/images/program/kedinasan.webp",
    alt: "Les Privat Masuk Sekolah Kedinasan",
  },
  {
    id: 9,
    image: "/images/program/bahasa-asing.webp",
    alt: "Les Privat Bahasa Asing",
  },
];

// ==========================================
// CUSTOMER SERVICE ROTATION — ROUND ROBIN
// ==========================================

const CS_ROTATION_KEY = "mytutor:program-belajar:cs-next-index:v1";

// Simpan pilihan CS selama halaman aktif. Tidak berubah saat React re-render
// atau StrictMode menjalankan subscription lebih dari sekali.
let pageContactIndex;

const subscribeContact = (onStoreChange) => {
  if (pageContactIndex === undefined) {
    const totalContacts = ctaBottomListDummy.length;

    if (totalContacts === 0) {
      pageContactIndex = 0;
    } else {
      try {
        const storedIndex = Number.parseInt(
          sessionStorage.getItem(CS_ROTATION_KEY) ?? "0",
          10,
        );

        pageContactIndex =
          Number.isInteger(storedIndex) && storedIndex >= 0
            ? storedIndex % totalContacts
            : 0;

        sessionStorage.setItem(
          CS_ROTATION_KEY,
          String((pageContactIndex + 1) % totalContacts),
        );
      } catch {
        // Jika storage diblokir, rotasi berurutan tidak bisa dijamin.
        pageContactIndex = Math.floor(Math.random() * totalContacts);
      }
    }

    onStoreChange();
  }

  return () => undefined;
};

const getContactSnapshot = () => pageContactIndex ?? 0;
const getServerContactSnapshot = () => 0;

// ==========================================
// DYNAMIC WHATSAPP LINK
// ==========================================

const generateWhatsAppLink = (contact, programName, regionName) => {
  if (!contact?.linkCTA) return undefined;

  try {
    const url = new URL(contact.linkCTA);
    const phone = url.searchParams.get("phone");

    // Hanya izinkan endpoint resmi WhatsApp dan nomor format internasional.
    if (
      url.origin !== "https://api.whatsapp.com" ||
      url.pathname !== "/send" ||
      url.username ||
      url.password ||
      !phone ||
      !/^[1-9]\d{7,14}$/.test(phone)
    ) {
      return undefined;
    }

    const existingMessage =
      url.searchParams.get("text")?.trim() ||
      `Hallo ${contact.adminName} https://mytutor.alfaprivat.com/, mau tanya program belajar yang tersedia di ALFA`;

    const message = [
      existingMessage,
      "",
      `Saya tertarik dengan program ${programName}.`,
      ...(regionName ? [`Wilayah: ${regionName}`] : []),
      "",
      "Mohon informasi mengenai biaya, jadwal, dan sistem belajarnya. Terima kasih.",
    ].join("\n");

    // Bangun ulang URL dengan query yang diperlukan saja.
    const whatsapp = new URL("https://api.whatsapp.com/send");
    whatsapp.searchParams.set("phone", phone);
    whatsapp.searchParams.set("text", message);

    return whatsapp.toString();
  } catch {
    return undefined;
  }
};

// ==========================================
// DETERMINISTIC CONTENT VARIATION — EXISTING
// ==========================================

const getRegionSeed = (region) => {
  return Array.from(region.toLowerCase()).reduce(
    (hash, char) => (Math.imul(31, hash) + char.charCodeAt(0)) >>> 0,
    0,
  );
};

// ==========================================
// PROGRAM BELAJAR COMPONENT
// ==========================================

const ProgramBelajar = ({ wilayah = "" }) => {
  const regionName = typeof wilayah === "string" ? wilayah.trim() : "";
  const hasRegion = regionName.length > 0;

  const contactIndex = useSyncExternalStore(
    subscribeContact,
    getContactSnapshot,
    getServerContactSnapshot,
  );

  const selectedContact =
    ctaBottomListDummy[contactIndex] ?? ctaBottomListDummy[0];

  // DYNAMIC REGIONAL SEO CONTENT — EXISTING
  const contentVariations = [
    {
      title: `Pilihan Program Les Privat di ${regionName}`,
      description: `Temukan berbagai program belajar Alfa Privat untuk siswa di ${regionName}, mulai dari jenjang TK/PAUD, SD, SMP, SMA, hingga persiapan masuk perguruan tinggi dan sekolah kedinasan.`,
    },
    {
      title: `Program Belajar Alfa Privat untuk Siswa di ${regionName}`,
      description: `Setiap jenjang pendidikan memiliki kebutuhan belajar yang berbeda. Kenali pilihan program Alfa Privat untuk mendukung perjalanan akademik siswa di ${regionName} sesuai tujuan pembelajarannya.`,
    },
    {
      title: `Program Les Privat Berbagai Jenjang di ${regionName}`,
      description: `Alfa Privat menyediakan pilihan program pembelajaran mulai dari pendidikan usia dini, pendampingan materi sekolah, persiapan seleksi pendidikan tinggi, hingga pengembangan kemampuan bahasa asing untuk siswa di ${regionName}.`,
    },
    {
      title: `Temukan Program Belajar yang Tepat di ${regionName}`,
      description: `Bagi orang tua dan siswa di ${regionName}, memilih program les privat yang sesuai merupakan langkah penting dalam merencanakan kebutuhan akademik. Jelajahi berbagai pilihan program belajar bersama Alfa Privat.`,
    },
    {
      title: `Pilihan Bimbingan Belajar untuk Berbagai Jenjang di ${regionName}`,
      description: `Kenali program pendampingan belajar Alfa Privat bagi siswa di ${regionName}, baik untuk memahami materi sekolah, mempersiapkan ujian masuk perguruan tinggi, maupun meningkatkan kemampuan bahasa asing.`,
    },
  ];

  const selectedContent = hasRegion
    ? contentVariations[
        getRegionSeed(`${regionName}-program-belajar`) %
          contentVariations.length
      ]
    : {
        title: "Program Belajar Terlengkap Bersama Alfa Privat",
        description: "",
      };

  const getProgramImageAlt = (program) => {
    if (!hasRegion) return program.alt;

    return `Informasi program ${program.alt} Alfa Privat untuk siswa di ${regionName}`;
  };

  return (
    <section className="program-belajar-section">
      <div className="container-program">
        {/* DYNAMIC REGIONAL HEADER */}
        <div className="program-belajar-heading">
          <h2 className="program-title">{selectedContent.title}</h2>

          {selectedContent.description && (
            <p className="program-belajar-description">
              {selectedContent.description}
            </p>
          )}
        </div>

        {/* PROGRAM GRID */}
        <div className="program-grid">
          {programData.map((program) => {
            const whatsappLink = generateWhatsAppLink(
              selectedContact,
              program.alt,
              regionName,
            );

            return (
              <a
                key={program.id}
                className="program-card program-card-whatsapp"
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-disabled={!whatsappLink}
                aria-label={
                  whatsappLink
                    ? `Konsultasi ${program.alt}${hasRegion ? ` di ${regionName}` : ""} melalui WhatsApp`
                    : `${program.alt} — kontak belum tersedia`
                }>
                <span
                  className="program-card-glass-reflection"
                  aria-hidden="true"
                />

                <div className="program-image-frame">
                  <img
                    loading="lazy"
                    decoding="async"
                    src={program.image}
                    alt={getProgramImageAlt(program)}
                    className="program-image"
                  />
                </div>

                {/* LIQUID GLASS CTA — satu link untuk keseluruhan card */}
                <div className="program-card-cta-wrapper">
                  <span className="program-card-cta">
                    <span
                      className="program-card-cta-reflection"
                      aria-hidden="true"
                    />
                    <span>
                      {whatsappLink
                        ? "Konsultasi Program"
                        : "Kontak belum tersedia"}
                    </span>
                    {whatsappLink && (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        width="17"
                        height="17"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round">
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    )}
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProgramBelajar;
