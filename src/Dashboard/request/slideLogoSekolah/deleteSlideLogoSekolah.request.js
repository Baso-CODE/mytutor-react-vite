import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function deleteSlideLogoSekolahRequest(slideLogoSekolahId) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(
      `${baseUrl}/slide-logo-schools/${slideLogoSekolahId}`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal menghapus Slide Logo Sekolah.");
    }

    return result;
  } catch (error) {
    console.error("Error deleting Slide Logo Sekolah:", error);
    throw error;
  }
}
