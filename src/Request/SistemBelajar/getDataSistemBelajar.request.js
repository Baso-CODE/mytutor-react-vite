import { baseUrl } from "../../Dashboard/utils/config";

export async function getDataSistemBelajar() {
  try {
    const response = await fetch(`${baseUrl}/learning-systems/all`, {
      method: "GET",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal mengambil data pilates");
    }

    return result;
  } catch (error) {
    console.error("❌ Error fetching pilates", error);
    throw error;
  }
}
