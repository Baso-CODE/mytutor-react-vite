import * as yup from "yup";

export const categoryFaqValidationSchema = yup.object().shape({
  name: yup
    .string()
    .trim()
    .min(3, "Name harus memiliki setidaknya 3 karakter")
    .max(100, "Name tidak boleh lebih dari 100 karakter")
    .required("Name wajib diisi"),

  slug: yup
    .string()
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
