import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function createKurikulumRequest(formData) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(`${baseUrl}/kurikulums/create`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.message || "Gagal menambahkan alasan Memilih alfa."
      );
    }

    return result;
  } catch (error) {
    console.error("Error creating alasan memilih alfa:", error);
    throw error;
  }
}
