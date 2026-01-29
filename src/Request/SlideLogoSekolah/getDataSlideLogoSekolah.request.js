import { baseUrl } from "../../Dashboard/utils/config";

export async function getDataSlideLogoSekolah() {
  try {
    const response = await fetch(`${baseUrl}/slide-logo-schools/all`, {
      method: "GET",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.message || "Gagal mengambil data slide Logo sekolah"
      );
    }

    return result;
  } catch (error) {
    console.error("❌ Error fetching slide Logo sekolah", error);
    throw error;
  }
}
