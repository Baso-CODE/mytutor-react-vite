import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function updateListsAlasanMemilihAlfaRequest(id, data) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(
      `${baseUrl}/alasan-memilih-alfas/lists/${id}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.message || "Gagal update category list memilih alfa."
      );
    }

    return result;
  } catch (error) {
    console.error("Error update category list memilih alfa:", error);
    throw error;
  }
}
