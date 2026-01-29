import * as yup from "yup";

export const kurikulumValidationSchema = yup.object().shape({
  titleComponentKurikulum: yup
    .string()
    .trim()
    .min(3, "Judul harus memiliki setidaknya 3 karakter")
    .max(100, "Judul tidak boleh lebih dari 100 karakter")
    .required("Judul wajib diisi"),

  slug: yup
    .string()
    .matches(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Slug hanya boleh mengandung huruf kecil, angka, dan tanda hubung"
    )
    .required("Slug wajib diisi"),

  descriptionComponent: yup
    .string()
    .trim()
    .min(10, "Deskripsi harus memiliki setidaknya 10 karakter")
    .max(500, "Deskripsi tidak boleh lebih dari 500 karakter")
    .required("Deskripsi wajib diisi"),

  // Validasi untuk logoImage
  logoImage: yup
    .mixed()
    .required("Logo Kurikulum wajib diunggah")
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

  // Validasi untuk listImage
  listImage: yup
    .mixed()
    .required("List Image wajib diunggah")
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
