import { baseUrl } from "../../Dashboard/utils/config";

export async function getDataListSekolah() {
  try {
    const response = await fetch(`${baseUrl}/list-scools/all`, {
      method: "GET",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal mengambil data list Sekolah");
    }

    return result;
  } catch (error) {
    console.error("❌ Error fetching list Sekolah", error);
    throw error;
  }
}
