import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";
export async function deleteTutoRequest(tutorId) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(`${baseUrl}/tutors/${tutorId}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal menghapus Tutor.");
    }

    return result;
  } catch (error) {
    console.error("Error deleting Tutor:", error);
    throw error;
  }
}
