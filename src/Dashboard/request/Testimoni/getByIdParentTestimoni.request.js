import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function getByIdParentTestimoniRequest(mapelId) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(
      `${baseUrl}/testimonis/parent-testimoni/${mapelId}`,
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
