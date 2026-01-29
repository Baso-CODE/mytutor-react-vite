import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function deleteListSekolahRequest(learnhingSystemId) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(
      `${baseUrl}/list-scools/${learnhingSystemId}`,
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
      throw new Error(result.message || "Gagal menghapus List Sekolah");
    }

    return result;
  } catch (error) {
    console.error("Error deleting List Sekolah:", error);
    throw error;
  }
}
