const formatSlugToTitle = (slug) => {
  return slug
    .split("-") // Pisahkan berdasarkan tanda hubung
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1)) // Kapitalisasi setiap kata
    .join(" "); // Gabungkan kembali dengan spasi
};

export default formatSlugToTitle;
