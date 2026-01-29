import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function getByIdAlasanMemilihAlfaRequest(alasanMemilihAlfaId) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(
      `${baseUrl}/alasan-memilih-alfas/${alasanMemilihAlfaId}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal get alasan memilih alfa.");
    }

    return result;
  } catch (error) {
    console.error("Error get alasan memilih alfa:", error);
    throw error;
  }
}
