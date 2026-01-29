import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function getByIdGradeRequest(gradeId) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(`${baseUrl}/tutors/grades/${gradeId}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal get Grade.");
    }

    return result;
  } catch (error) {
    console.error("Error get Grade:", error);
    throw error;
  }
}
