import { baseUrl } from "../../Dashboard/utils/config";

export async function getDataListKeunggulan() {
  try {
    const response = await fetch(`${baseUrl}/keunggulans/all`, {
      method: "GET",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.message || "Gagal mengambil data list alur keunggulan"
      );
    }

    return result;
  } catch (error) {
    console.error("❌ Error fetching list alur keunggulan", error);
    throw error;
  }
}
