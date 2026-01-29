import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function updateTestimoniRequest(id, formData) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(`${baseUrl}/testimonis/${id}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal update Mapel.");
    }

    return result;
  } catch (error) {
    console.error("Error update Mapel:", error);
    throw error;
  }
}
