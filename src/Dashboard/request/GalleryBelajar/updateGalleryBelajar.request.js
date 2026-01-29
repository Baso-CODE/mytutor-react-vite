import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function updateGalleryBelajarRequest(id, formData) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(`${baseUrl}/gallery-belajars/${id}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal update gallery belajar.");
    }

    return result;
  } catch (error) {
    console.error("Error update gallery belajar:", error);
    throw error;
  }
}
