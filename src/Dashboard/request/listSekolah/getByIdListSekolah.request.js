import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";
export async function getByIdListSekolahRequest(listId) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(`${baseUrl}/list-scools/${listId}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal get List Sekolah");
    }

    return result;
  } catch (error) {
    console.error("Error get List Sekolah:", error);
    throw error;
  }
}
