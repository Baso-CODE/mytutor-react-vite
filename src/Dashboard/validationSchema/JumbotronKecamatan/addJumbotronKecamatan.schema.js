import * as Yup from "yup";

export const jumbotronKecamatanValidationSchema = Yup.object({
  title: Yup.string()
    .required("Judul wajib diisi")
    .min(5, "Judul minimal 5 karakter")
    .max(200, "Judul maksimal 100 karakter"),
  description: Yup.string()
    .required("Deskripsi wajib diisi")
    .min(10, "Deskripsi minimal 10 karakter"),
  button_text: Yup.string()
    .required("Teks tombol wajib diisi")
    .max(50, "Teks tombol maksimal 50 karakter"),
  url_button: Yup.string().nullable().url("URL tombol tidak valid"),
  SEO: Yup.string()
    .required("SEO wajib diisi")
    .max(255, "SEO maksimal 255 karakter"),
  meta_deskripsi: Yup.string()
    .required("Meta Deskripsi wajib diisi")
    .max(255, "Meta deskripsi maksimal 255 karakter"),
  image: Yup.mixed()
    .required("Image wajib diunggah")
    .nullable()
    .test(
      "fileSize",
      "Ukuran file terlalu besar, maksimal 1MB",
      (value) => !value || (value && value.size <= 1024 * 1024)
    )
    .test(
      "fileType",
      "Format file tidak valid, hanya JPG, WEBP, JPEG, dan PNG yang diperbolehkan",
      (value) =>
        !value ||
        (value &&
          ["image/jpeg", "image/jpg", "image/png", "image/webp"].includes(
            value.type
          ))
    ),
});
