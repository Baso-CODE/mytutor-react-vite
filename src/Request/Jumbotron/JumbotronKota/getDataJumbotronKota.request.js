import { baseUrl } from "../../../Dashboard/utils/config";

export async function getDataJumbotronKota() {
  try {
    const response = await fetch(`${baseUrl}/jumbotrons-kota/no-childs`, {
      method: "GET",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal mengambil data Jumbotron kota");
    }

    return result;
  } catch (error) {
    console.error("❌ Error fetching Jumbotron kota", error);
    throw error;
  }
}
