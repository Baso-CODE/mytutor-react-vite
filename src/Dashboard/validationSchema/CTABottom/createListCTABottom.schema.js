import * as yup from "yup";

export const listCTABottomValidationSchema = yup.object().shape({
  adminName: yup
    .string()
    .trim()
    .min(3, "Nama Admin harus memiliki setidaknya 3 karakter")
    .max(100, "Nama Admin tidak boleh lebih dari 100 karakter")
    .required("Nama Admin wajib diisi"),

  slug: yup
    .string()
    .matches(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Slug hanya boleh mengandung huruf kecil, angka, dan tanda hubung"
    )
    .required("Slug wajib diisi"),

  phoneNumber: yup
    .string()
    .matches(/^\+?\d{3,4}-\d{3,4}-\d{3,4}$/, "Format nomor telepon tidak valid")
    .required("Nomor telepon wajib diisi"),

  linkCTA: yup
    .string()
    .url("Link CTA harus berupa URL yang valid")
    .required("Link CTA wajib diisi"),

  ket: yup
    .string()
    .trim()
    .max(500, "Keterangan tidak boleh lebih dari 500 karakter")
    .notRequired(),
});
