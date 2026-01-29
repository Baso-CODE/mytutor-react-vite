import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function deleteCTABottomRequest(ctaBottomId) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(`${baseUrl}/cta-bottoms/${ctaBottomId}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal menghapus CTA Bottom");
    }

    return result;
  } catch (error) {
    console.error("Error deleting CTA Bottom:", error);
    throw error;
  }
}
