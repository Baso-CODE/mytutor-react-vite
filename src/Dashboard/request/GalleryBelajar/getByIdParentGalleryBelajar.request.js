import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function getByIdParentGalleryBelajarRequest(galleryBelajarId) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(
      `${baseUrl}/gallery-belajars/parent-gallery-belajar/${galleryBelajarId}`,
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
      throw new Error(result.message || "Gagal get mapel.");
    }

    return result;
  } catch (error) {
    console.error("Error get mapel:", error);
    throw error;
  }
}
