import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function deleteTestimoniRequest(testimoniId) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(`${baseUrl}/testimonis/${testimoniId}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal menghapus testimoni.");
    }

    return result;
  } catch (error) {
    console.error("Error deleting testimoni:", error);
    throw error;
  }
}
