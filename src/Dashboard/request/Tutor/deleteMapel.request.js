import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function deleteMapelRequest(mapelId) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(`${baseUrl}/tutors/mapels/${mapelId}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal menghapus learnhingSystem.");
    }

    return result;
  } catch (error) {
    console.error("Error deleting learnhingSystem:", error);
    throw error;
  }
}
