import { baseUrl } from "../../Dashboard/utils/config";

export async function getDataStatistikAlfa() {
  try {
    const response = await fetch(`${baseUrl}/statistik-alfas/all`, {
      method: "GET",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal mengambil data statistik");
    }

    return result;
  } catch (error) {
    console.error("❌ Error fetching statistik", error);
    throw error;
  }
}
