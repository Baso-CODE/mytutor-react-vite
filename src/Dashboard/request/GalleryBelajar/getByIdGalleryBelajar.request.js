import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function getByIdGalleryBelajarRequest(galleryBelajarId) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(
      `${baseUrl}/gallery-belajars/${galleryBelajarId}`,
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
      throw new Error(result.message || "Gagal get gallery belajar.");
    }

    return result;
  } catch (error) {
    console.error("Error get gallery belajar:", error);
    throw error;
  }
}
