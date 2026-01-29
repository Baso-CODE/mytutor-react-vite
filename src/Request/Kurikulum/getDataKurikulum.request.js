import { baseUrl } from "../../Dashboard/utils/config";

export async function getDataKurikulum() {
  try {
    const response = await fetch(`${baseUrl}/kurikulums/all`, {
      method: "GET",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal mengambil data kurikulum");
    }

    return result;
  } catch (error) {
    console.error("❌ Error fetching kurikulum", error);
    throw error;
  }
}
