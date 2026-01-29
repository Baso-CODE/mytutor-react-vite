import { baseUrl } from "../../Dashboard/utils/config";

export async function getDataGalleryBelajar() {
  try {
    const response = await fetch(
      `${baseUrl}/gallery-belajars/parent-gallery-belajar/all`,
      {
        method: "GET",
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal mengambil data gallery Belajar");
    }

    return result;
  } catch (error) {
    console.error("❌ Error fetching gallery Belajar", error);
    throw error;
  }
}
