import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function deleteParentKeunggulanRequest(keunggulanId) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(
      `${baseUrl}/keunggulans/parent-keunggulan/${keunggulanId}`,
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
      throw new Error(result.message || "Gagal menghapus keunggulan.");
    }

    return result;
  } catch (error) {
    console.error("Error deleting keunggulan:", error);
    throw error;
  }
}
