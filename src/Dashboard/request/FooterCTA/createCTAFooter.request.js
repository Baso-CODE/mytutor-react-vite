import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function createCTAFooterRequest(data) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(`${baseUrl}/cta-bottoms/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal menambahkan CTA Bottom.");
    }

    return result;
  } catch (error) {
    console.error("Error creating CTA Bottom:", error);
    throw error;
  }
}
