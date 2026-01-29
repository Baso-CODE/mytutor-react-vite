import { baseUrl } from "../../../Dashboard/utils/config";

export async function getDataJumbotronKecamatan() {
  try {
    const response = await fetch(`${baseUrl}/jumbotrons-kecamatan/no-childs`, {
      method: "GET",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.message || "Gagal mengambil data Jumbotron kecamatan"
      );
    }

    return result;
  } catch (error) {
    console.error("❌ Error fetching Jumbotron kecamatan", error);
    throw error;
  }
}
