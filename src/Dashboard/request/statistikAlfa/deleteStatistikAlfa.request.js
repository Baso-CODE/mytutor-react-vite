import Cookies from "js-cookie";
import { baseUrl } from "../../utils/config";

export async function deleteStatistikAlfaRequest(learnhingSystemId) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(
      `${baseUrl}/statistik-alfas/${learnhingSystemId}`,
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
      throw new Error(result.message || "Gagal menghapus Statistik Alfa.");
    }

    return result;
  } catch (error) {
    console.error("Error deleting Statistik Alfa:", error);
    throw error;
  }
}
