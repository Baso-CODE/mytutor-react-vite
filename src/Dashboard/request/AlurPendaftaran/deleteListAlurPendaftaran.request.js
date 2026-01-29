import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function deleteListAlurPendaftaranRequest(
  deleteListAlurPendaftranId
) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(
      `${baseUrl}/alur-pendaftarans/lists/${deleteListAlurPendaftranId}`,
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
      throw new Error(result.message || "Gagal menghapus alasan memilih alfa.");
    }

    return result;
  } catch (error) {
    console.error("Error deleting alasan memilih alfa:", error);
    throw error;
  }
}
