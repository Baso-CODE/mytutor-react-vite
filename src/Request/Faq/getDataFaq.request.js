import { baseUrl } from "../../Dashboard/utils/config";

export async function getDataFaq() {
  try {
    const response = await fetch(`${baseUrl}/faqs/parents/all`, {
      method: "GET",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.message || "Gagal mengambil data alur Pendaftaran"
      );
    }

    return result;
  } catch (error) {
    console.error("❌ Error fetching alur Pendaftaran", error);
    throw error;
  }
}
