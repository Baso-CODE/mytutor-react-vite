import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function updateAboutUsRequest(id, formData) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(`${baseUrl}/about-us-alfas/${id}`, {
      method: "PATCH", // Menggunakan PATCH untuk update sebagian data
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal memperbarui About Us.");
    }

    return result;
  } catch (error) {
    console.error("Error updating About Us:", error);
    throw error;
  }
}
