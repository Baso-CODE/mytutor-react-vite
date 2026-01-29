import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function getByIdFaqRequest(faqId) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(`${baseUrl}/faqs/parents/${faqId}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal get Faq.");
    }

    return result;
  } catch (error) {
    console.error("Error get Faq:", error);
    throw error;
  }
}
