import { baseUrl } from "../../Dashboard/utils/config";

export async function getDataMapel() {
  try {
    const response = await fetch(`${baseUrl}/tutors/parent-mapels/all`, {
      method: "GET",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal mengambil data alur Mapel");
    }

    return result;
  } catch (error) {
    console.error("❌ Error fetching alur Mapel", error);
    throw error;
  }
}
