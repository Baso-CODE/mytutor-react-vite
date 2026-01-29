import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function createListsAlasanMemilihAlfaRequest(data) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(`${baseUrl}/alasan-memilih-alfas/lists`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.message || "Gagal menambahkan category list memilih alfa."
      );
    }

    return result;
  } catch (error) {
    console.error("Error creating category list memilih alfa:", error);
    throw error;
  }
}
