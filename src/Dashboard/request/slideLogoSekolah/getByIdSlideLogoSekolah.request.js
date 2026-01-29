import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";
export async function getBySlideLogoSekolahRequest(slideLogoSekolahId) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(
      `${baseUrl}/slide-logo-schools/${slideLogoSekolahId}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal get Slide Logo Sekolah.");
    }

    return result;
  } catch (error) {
    console.error("Error get Slide Logo Sekolah:", error);
    throw error;
  }
}
