import * as Yup from "yup";

export const categoryBelajarValidationSchema = Yup.object().shape({
  name: Yup.string()
    .required("Nama kategori wajib diisi")
    .matches(/^[a-zA-Z\s]+$/, "Nama hanya boleh berisi huruf dan spasi"),
  slug: Yup.string()
    .required("Slug wajib diisi")
    .matches(
      /^[a-z0-9-]+$/,
      "Slug hanya boleh berisi huruf kecil, angka, dan tanda -"
    ),
});
