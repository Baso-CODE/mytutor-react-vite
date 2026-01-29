import "./SuccessStory.css";

const SuccessStory = () => {
  const data = [
    {
      image: "/images/success-story/abysal.jpeg",
      name: "Abysal",
    },
    {
      image: "/images/success-story/Alba.jpg",
      name: "Alba",
    },
    {
      image: "/images/success-story/ariqah.webp",
      name: "Ariqah",
    },
    {
      image: "/images/success-story/arya.jpeg",
      name: "Arya",
    },
    {
      image: "/images/success-story/dewita.jpeg",
      name: "Dewita",
    },
    {
      image: "/images/success-story/Diandra-Undi.jpeg",
      name: "Diandra UNDIP",
    },
    {
      image: "/images/success-story/Diandra_IUP_ITB.jpeg",
      name: "Diandara ITB",
    },
    {
      image: "/images/success-story/Dias.jpeg",
      name: "Dias",
    },
    {
      image: "/images/success-story/eshan.webp",
      name: "Eshan",
    },
    {
      image: "/images/success-story/hanin.webp",
      name: "Hanin",
    },
    {
      image: "/images/success-story/jeriko.webp",
      name: "Jeriko",
    },
    {
      image: "/images/success-story/kevin.webp",
      name: "Kevin",
    },
    {
      image: "/images/success-story/Linda.jpeg",
      name: "Linda",
    },
    {
      image: "/images/success-story/reka.jpeg",
      name: "Reka",
    },
    {
      image: "/images/success-story/reyza.jpg",
      name: "Reyza",
    },
    {
      image: "/images/success-story/Rissa.jpeg",
      name: "Rissa",
    },
    {
      image: "/images/success-story/Roida.jpeg",
      name: "Roida",
    },
    {
      image: "/images/success-story/Success_Story_Diandra.jpeg",
      name: "Diandra",
    },
    {
      image: "/images/success-story/viona.jpg",
      name: "Viona",
    },
    {
      image: "/images/success-story/zadwa.webp",
      name: "Zadwa",
    },

    {
      image: "/images/success-story/ichwan.jpeg",
      name: "Ichwan",
    },
  ];
  return (
    <div className="success-story-container">
      <h2>SUCCESS STORY</h2>
      <p className="success-story-description">
        Tim kami telah membantu siswa diterima di berbagai universitas berikut:
      </p>
      <div className="success-story-content">
        {data.map((item) => (
          <div className="success-story-item">
            <img
              loading="lazy"
              src={item.image}
              alt={`Success Story ${item.name} les privat Online & Guru ke Rumah (TK, SD, SMP, SMA, AKM, Mahasiswa, Bahasa Asing, Simak UI, SBMPTN) - Matrix Tutoring`}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default SuccessStory;
