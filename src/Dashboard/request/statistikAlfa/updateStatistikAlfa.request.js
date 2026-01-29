import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function updateStatistikAlfaRequest(id, formData) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(`${baseUrl}/statistik-alfas/${id}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal update Statistik Alfa .");
    }

    return result;
  } catch (error) {
    console.error("Error update Statistik Alfa  :", error);
    throw error;
  }
}
