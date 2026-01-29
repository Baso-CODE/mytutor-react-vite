import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function deleteAboutUsAlfa(aboutId) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(`${baseUrl}/about-us-alfas/${aboutId}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal menghapus About.");
    }

    return result;
  } catch (error) {
    console.error("Error deleting About:", error);
    throw error;
  }
}
