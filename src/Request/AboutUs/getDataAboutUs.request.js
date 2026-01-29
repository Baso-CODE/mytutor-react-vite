import { baseUrl } from "../../Dashboard/utils/config";

export async function getDataAboutUs() {
  try {
    const response = await fetch(`${baseUrl}/about-us-alfas/all`, {
      method: "GET",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal mengambil data About Us.");
    }

    return result;
  } catch (error) {
    console.error("❌ Error fetching About Us:", error);
    throw error;
  }
}
