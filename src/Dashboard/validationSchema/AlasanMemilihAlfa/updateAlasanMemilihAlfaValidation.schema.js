import * as Yup from "yup";

export const updateAlasanMemilihAlfaSchema = Yup.object({
  title: Yup.string().required("Judul wajib diisi"),
  description: Yup.string().required("Deskripsi wajib diisi"),
  image: Yup.mixed()
    .nullable()
    .notRequired()
    .test("fileSize", "Ukuran file terlalu besar, maksimal 1MB", (value) => {
      return !value || (value && value.size <= 1 * 1024 * 1024); // 1MB
    })
    .test(
      "fileType",
      "Format file tidak valid, hanya mendukung format gambar",
      (value) => {
        return (
          !value ||
          (value &&
            ["image/jpeg", "image/png", "image/gif", "image/webp"].includes(
              value.type
            ))
        );
      }
    ),
});
