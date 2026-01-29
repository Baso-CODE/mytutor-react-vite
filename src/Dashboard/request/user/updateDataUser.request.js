import Cookies from "js-cookie";
import { baseUrl } from "../../utils/config";

export async function updateUser(userId, formData) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(`${baseUrl}/users/update/${userId}`, {
      method: "PATCH",
      body: formData,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal memperbarui user.");
    }

    return result;
  } catch (error) {
    console.error("Error updating user:", error);
    throw error;
  }
}
