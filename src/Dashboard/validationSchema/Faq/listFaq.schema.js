import * as yup from "yup";

export const listFaqValidationSchema = yup.object().shape({
  question: yup
    .string()
    .trim()
    .min(5, "Pertanyaan harus memiliki setidaknya 5 karakter")
    .max(255, "Pertanyaan tidak boleh lebih dari 255 karakter")
    .required("Pertanyaan wajib diisi"),

  answer: yup
    .string()
    .trim()
    .min(10, "Jawaban harus memiliki setidaknya 10 karakter")
    .max(2000, "Jawaban tidak boleh lebih dari 2000 karakter")
    .required("Jawaban wajib diisi"),

  categoryId: yup
    .number()
    .nullable()
    .transform((value, originalValue) => (originalValue === "" ? null : value))
    .positive("Kategori harus berupa ID yang valid")
    .integer("Kategori harus berupa angka"),
});
