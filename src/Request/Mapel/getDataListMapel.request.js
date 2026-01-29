import { baseUrl } from "../../Dashboard/utils/config";

export async function getDataListMapel() {
  try {
    const response = await fetch(`${baseUrl}/tutors/mapels/all`, {
      method: "GET",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal mengambil data list mapel");
    }

    return result;
  } catch (error) {
    console.error("❌ Error fetching list mapel", error);
    throw error;
  }
}
