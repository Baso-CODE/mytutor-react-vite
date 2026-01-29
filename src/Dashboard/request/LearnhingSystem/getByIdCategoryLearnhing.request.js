import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function getByIdCategoryLearnhingRequest(id) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(
      `${baseUrl}/learning-systems/category-belajar/${id}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal mengambil data About Us.");
    }

    return result;
  } catch (error) {
    console.error("Error fetching About Us:", error);
    throw error;
  }
}
