import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function updateTutorRequest(id, formData) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(`${baseUrl}/tutors/${id}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal update Tutor ");
    }

    return result;
  } catch (error) {
    console.error("Error update Tutor :", error);
    throw error;
  }
}
