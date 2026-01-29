import * as Yup from "yup";

export const validationPasswordSchema = Yup.object({
  oldPassword: Yup.string().required("Password lama diperlukan"),
  newPassword: Yup.string()
    .min(5, "Password baru harus memiliki minimal 5 karakter")
    .required("Password baru diperlukan"),
});
