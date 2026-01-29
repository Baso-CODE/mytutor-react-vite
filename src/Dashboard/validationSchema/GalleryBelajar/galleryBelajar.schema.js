import * as yup from "yup";

export const galleryBelajarValidationSchema = yup.object().shape({
  title: yup
    .string()
    .trim()
    .min(3, "Judul harus memiliki setidaknya 3 karakter")
    .max(100, "Judul tidak boleh lebih dari 100 karakter")
    .required("Judul wajib diisi"),
  image: yup
    .mixed()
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
  category: yup
    .string()
    .oneOf(
      ["offline", "online"],
      "Kategori hanya boleh 'offline' atau 'online'"
    )
    .required("Kategori wajib diisi"),
});
