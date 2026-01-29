import { baseUrl } from "../../Dashboard/utils/config";

export async function getDataListGalleryBelajar() {
  try {
    const response = await fetch(`${baseUrl}/gallery-belajars/all`, {
      method: "GET",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.message || "Gagal mengambil data list alur gallery Belajar"
      );
    }

    return result;
  } catch (error) {
    console.error("❌ Error fetching list alur gallery Belajar", error);
    throw error;
  }
}
