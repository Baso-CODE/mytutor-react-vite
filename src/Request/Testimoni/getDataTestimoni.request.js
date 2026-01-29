import { baseUrl } from "../../Dashboard/utils/config";

export async function getDataTestimoni() {
  try {
    const response = await fetch(`${baseUrl}/testimonis/parent-testimoni/all`, {
      method: "GET",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal mengambil data Testimoni");
    }

    return result;
  } catch (error) {
    console.error("❌ Error fetching Testimoni", error);
    throw error;
  }
}
