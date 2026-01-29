import { baseUrl } from "../../Dashboard/utils/config";

export async function getDataSingleLoopContactCS() {
  try {
    const response = await fetch(
      `${baseUrl}/cta-bottoms/lists/loop-contact-cs`,
      {
        method: "GET",
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal mengambil data loop cta");
    }

    return result;
  } catch (error) {
    console.error("❌ Error fetching loop cta", error);
    throw error;
  }
}
