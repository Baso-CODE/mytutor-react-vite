import { baseUrl } from "../../Dashboard/utils/config";

export async function getDataListAlsanMemilihAlfa() {
  try {
    const response = await fetch(`${baseUrl}/alasan-memilih-alfas/lists/all`, {
      method: "GET",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal mengambil data list Alasan");
    }

    return result;
  } catch (error) {
    console.error("❌ Error fetching list Alasan", error);
    throw error;
  }
}
