import { baseUrl } from "../../Dashboard/utils/config";

export async function getDataListFaq() {
  try {
    const response = await fetch(`${baseUrl}/faqs/lists/all`, {
      method: "GET",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.message || "Gagal mengambil data list alur Pendaftaran"
      );
    }

    return result;
  } catch (error) {
    console.error("❌ Error fetching list alur Pendaftaran", error);
    throw error;
  }
}
