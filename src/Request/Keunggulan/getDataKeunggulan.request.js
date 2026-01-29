import { baseUrl } from "../../Dashboard/utils/config";

export async function getDataKeunggulan() {
  try {
    const response = await fetch(
      `${baseUrl}/keunggulans/parent-keunggulan/all`,
      {
        method: "GET",
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal mengambil data Keunggulan");
    }

    return result;
  } catch (error) {
    console.error("❌ Error fetching Keunggulan", error);
    throw error;
  }
}
