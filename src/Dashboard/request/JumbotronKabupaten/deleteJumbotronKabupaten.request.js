import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function deleteJumbotronKabupatenRequest(jumbotronId) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(
      `${baseUrl}/jumbotrons-kabupaten/${jumbotronId}`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal menghapus Jumbotron.");
    }

    return result;
  } catch (error) {
    console.error("Error deleting Jumbotron:", error);
    throw error;
  }
}
