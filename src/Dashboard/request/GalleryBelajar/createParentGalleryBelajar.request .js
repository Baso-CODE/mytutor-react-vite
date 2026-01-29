import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function createParentGalleryBelajarRequest(data) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(
      `${baseUrl}/gallery-belajars/parent-gallery-belajar/create`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal menambahkan Mapel.");
    }

    return result;
  } catch (error) {
    console.error("Error creating Mapel:", error);
    throw error;
  }
}
