import * as Yup from "yup";

export const aboutUsValidationSchema = Yup.object({
  title: Yup.string().required("Judul wajib diisi"),
  description: Yup.string().required("Deskripsi wajib diisi"),
  image: Yup.mixed()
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
  url_image: Yup.string().url("URL gambar tidak valid").nullable(),
  vision: Yup.string().nullable(),
  mission: Yup.string().nullable(),
});
