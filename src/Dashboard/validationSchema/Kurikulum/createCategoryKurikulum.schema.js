import * as yup from "yup";

export const categoryKurikulumValidationSchema = yup.object().shape({
  titleKurikulum: yup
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

  description: yup
    .string()
    .trim()
    .min(10, "Deskripsi harus memiliki setidaknya 10 karakter")
    .max(500, "Deskripsi tidak boleh lebih dari 500 karakter")
    .required("Deskripsi wajib diisi"),

  listKurikulum: yup
    .array()
    .of(
      yup.object().shape({
        titleItem: yup
          .string()
          .trim()
          .min(3, "Judul item harus memiliki setidaknya 3 karakter")
          .max(100, "Judul item tidak boleh lebih dari 100 karakter")
          .required("Judul item wajib diisi"),

        slug: yup
          .string()
          .matches(
            /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
            "Slug hanya boleh mengandung huruf kecil, angka, dan tanda hubung"
          )
          .required("Slug item wajib diisi"),
      })
    )
    .min(1, "Minimal harus ada satu item dalam list kurikulum")
    .required("List kurikulum wajib diisi"),
});
