import { baseUrl } from "../../Dashboard/utils/config";

export async function getDataListTestimoni() {
  try {
    const response = await fetch(`${baseUrl}/testimonis/all`, {
      method: "GET",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal mengambil data testimoni");
    }

    return result;
  } catch (error) {
    console.error("❌ Error fetching testimoni", error);
    throw error;
  }
}
