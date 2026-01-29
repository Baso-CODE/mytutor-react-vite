import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function deleteParentGalleryBelajarRequest(galleryBelajarId) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(
      `${baseUrl}/gallery-belajars/parent-gallery-belajar/${galleryBelajarId}`,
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
      throw new Error(
        result.message || "Gagal menghapus parent gallery belajar."
      );
    }

    return result;
  } catch (error) {
    console.error("Error deleting parent gallery belajar:", error);
    throw error;
  }
}
