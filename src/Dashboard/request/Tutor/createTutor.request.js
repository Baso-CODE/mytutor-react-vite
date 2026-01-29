import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function createTutorRequest(formData) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(`${baseUrl}/tutors/create`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal menambahkan Tutor ");
    }

    return result;
  } catch (error) {
    console.error("Error creating Tutor :", error);
    throw error;
  }
}
