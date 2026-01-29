import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function updateJumbotronKelurahanRequest(id, formData) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(`${baseUrl}/jumbotrons-kelurahan/${id}`, {
      method: "PATCH", // Menggunakan PATCH untuk update sebagian data
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData, // FormData digunakan untuk mengirim file dan teks
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal memperbarui Jumbotron.");
    }

    return result;
  } catch (error) {
    console.error("Error updating jumbotron:", error);
    throw error;
  }
}
