import { baseUrl } from "../../Dashboard/utils/config";

export async function getDataListCTAFooter() {
  try {
    const response = await fetch(`${baseUrl}/cta-bottoms/lists/all`, {
      method: "GET",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal mengambil data list footer cta");
    }

    return result;
  } catch (error) {
    console.error("❌ Error fetching list footer cta", error);
    throw error;
  }
}
