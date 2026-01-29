import { baseUrl } from "../../Dashboard/utils/config";

export async function getDataAlasanMemilihAlfa() {
  try {
    const response = await fetch(`${baseUrl}/alasan-memilih-alfas/all`, {
      method: "GET",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.message || "Gagal mengambil data AlasanMemilihALfa"
      );
    }

    return result;
  } catch (error) {
    console.error("❌ Error fetching AlasanMemilihALfa", error);
    throw error;
  }
}
