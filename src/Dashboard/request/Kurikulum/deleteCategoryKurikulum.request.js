import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function deleteCategoryKurikulumRequest(categoryKurikulumId) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(
      `${baseUrl}/kurikulums/categories/${categoryKurikulumId}`,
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
      throw new Error(
        result.message || "Gagal menghapus list alasan memilih alfa."
      );
    }

    return result;
  } catch (error) {
    console.error("Error deleting list alasan memilih alfa:", error);
    throw error;
  }
}
