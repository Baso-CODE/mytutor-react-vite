import * as Yup from "yup";

export const updateLearningSystemValidationSchema = Yup.object({
  title: Yup.string().required("Judul wajib diisi"),
  description: Yup.string().required("Deskripsi wajib diisi"),
  image: Yup.mixed()
    .nullable()
    .notRequired()
    .test("fileSize", "Ukuran file terlalu besar, maksimal 1MB", (value) => {
      return !value || (value && value.size <= 1 * 1024 * 1024); // 1MB
    })
    .test(
      "fileType",
      "Format file tidak valid, hanya mendukung format gambar",
      (value) => {
        return (
          !value ||
          (value &&
            ["image/jpeg", "image/png", "image/gif", "image/webp"].includes(
              value.type
            ))
        );
      }
    ),
  url_image: Yup.string().url("URL gambar tidak valid").nullable(),
  duration: Yup.number()
    .nullable()
    .min(1, "Durasi minimal 1 minggu atau bulan")
    .max(52, "Durasi maksimal 52 minggu atau 12 bulan"),
  level: Yup.string()
    .oneOf(["Beginner", "Intermediate", "Advanced"], "Level tidak valid")
    .required("Level wajib dipilih"),
  category_id: Yup.string().required("Kategori wajib dipilih"),
});
