import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function deleteCategoryBelajar(categoryBelajarId) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(
      `${baseUrl}/learning-systems/category-belajar/${categoryBelajarId}`,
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
      throw new Error(result.message || "Gagal menghapus category belajar.");
    }

    return result;
  } catch (error) {
    console.error("Error deleting category belajar:", error);
    throw error;
  }
}
