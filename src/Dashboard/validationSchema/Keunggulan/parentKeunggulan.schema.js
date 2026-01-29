import * as yup from "yup";

export const parentKeunggulanValidationSchema = yup.object().shape({
  title: yup
    .string()
    .trim()
    .min(3, "Judul harus memiliki setidaknya 3 karakter")
    .max(100, "Judul tidak boleh lebih dari 100 karakter")
    .required("Judul wajib diisi"),
  subTitle: yup
    .string()
    .trim()
    .min(3, "Sub Title harus memiliki setidaknya 3 karakter")
    .max(100, "Sub Title tidak boleh lebih dari 100 karakter")
    .required("Sub Title wajib diisi"),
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
  slug: yup
    .string()
    .matches(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Slug hanya boleh mengandung huruf kecil, angka, dan tanda hubung"
    )
    .required("Slug wajib diisi"),
});
