import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function updatePassword(userId, updateData) {
  try {
    const token = Cookies.get("token_auth");

    const response = await fetch(`${baseUrl}/users/update/password/${userId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(updateData),
    });

    const result = await response.json();
    return result;
  } catch (error) {
    console.error("Error updating password:", error);
    throw error;
  }
}
