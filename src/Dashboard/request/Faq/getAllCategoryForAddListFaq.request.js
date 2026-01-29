import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function getAllCategoryForAddListFaqRequest() {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(`${baseUrl}/faqs/categories/all`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal mengambil category Faq.");
    }

    return result;
  } catch (error) {
    console.error("Error fetching category Faq:", error);
    throw error;
  }
}
