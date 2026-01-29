import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function createGalleryBelajarRequest(formData) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(`${baseUrl}/gallery-belajars/create`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal menambahkan gallery belajar.");
    }

    return result;
  } catch (error) {
    console.error("Error creating gallery belajar:", error);
    throw error;
  }
}
