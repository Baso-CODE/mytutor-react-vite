import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function createStatistikAlfaRequest(formData) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(`${baseUrl}/statistik-alfas/create`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal menambahkan Statistik Alfa .");
    }

    return result;
  } catch (error) {
    console.error("Error creating Statistik Alfa  :", error);
    throw error;
  }
}
