import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function createGradeRequest(data) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(`${baseUrl}/tutors/grades/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal menambahkan Grade.");
    }

    return result;
  } catch (error) {
    console.error("Error creating Grade:", error);
    throw error;
  }
}
