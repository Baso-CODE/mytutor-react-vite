import { baseUrl } from "../../Dashboard/utils/config";

export async function getDataFooterCTA() {
  try {
    const response = await fetch(`${baseUrl}/cta-bottoms/all`, {
      method: "GET",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal mengambil data footer cta");
    }

    return result;
  } catch (error) {
    console.error("❌ Error fetching footer cta", error);
    throw error;
  }
}
