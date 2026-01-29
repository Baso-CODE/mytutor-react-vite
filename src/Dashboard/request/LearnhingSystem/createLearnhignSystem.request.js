import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function createLearnhingSystemRequest(formData) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(`${baseUrl}/learning-systems/create`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.message || "Gagal menambahkan createLearnhingSystem US."
      );
    }

    return result;
  } catch (error) {
    console.error("Error creating createLearnhingSystem US :", error);
    throw error;
  }
}
