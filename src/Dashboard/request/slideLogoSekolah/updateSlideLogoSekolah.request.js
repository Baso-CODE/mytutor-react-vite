import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function updateSlideLogoSekolahRequest(id, formData) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(`${baseUrl}/slide-logo-schools/${id}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal update Slide Logo Sekolah");
    }

    return result;
  } catch (error) {
    console.error("Error update Slide Logo Sekolah:", error);
    throw error;
  }
}
