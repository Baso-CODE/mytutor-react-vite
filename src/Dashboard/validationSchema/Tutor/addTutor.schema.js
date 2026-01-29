import * as yup from "yup";

export const tutorValidationSchema = yup.object({
  nama: yup.string().required("Nama wajib diisi"),
  universitas: yup.string().required("Universitas wajib diisi"),
  jurusan: yup.string().required("Jurusan wajib diisi"),
  masterId: yup.string().required("Mata pelajaran master wajib dipilih"),
  mapelIds: yup.array().min(1, "Minimal satu mata pelajaran harus dipilih"),
  gradeIds: yup.array().min(1, "Minimal satu grade harus dipilih"),
  image: yup
    .mixed()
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
});
