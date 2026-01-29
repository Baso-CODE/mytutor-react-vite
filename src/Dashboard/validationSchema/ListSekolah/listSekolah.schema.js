import * as yup from "yup";

export const listSekolahValidationSchema = yup.object().shape({
  title: yup
    .string()
    .trim()
    .min(3, "Judul harus memiliki setidaknya 3 karakter")
    .max(100, "Judul tidak boleh lebih dari 100 karakter")
    .required("Judul wajib diisi"),

  slug: yup
    .string() // Pastikan ini ditambahkan sebelum .matches()
    .matches(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Slug hanya boleh mengandung huruf kecil, angka, dan tanda hubung"
    )
    .required("Slug wajib diisi"),

  description: yup
    .string()
    .trim()
    .min(10, "Deskripsi harus memiliki setidaknya 10 karakter")
    .max(500, "Deskripsi tidak boleh lebih dari 500 karakter")
    .required("Deskripsi wajib diisi"),
});
