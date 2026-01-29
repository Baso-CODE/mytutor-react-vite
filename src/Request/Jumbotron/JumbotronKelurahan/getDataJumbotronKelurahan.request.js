import { baseUrl } from "../../../Dashboard/utils/config";

export async function getDataJumbotronKelurahan() {
  try {
    const response = await fetch(`${baseUrl}/jumbotrons-kelurahan/no-childs`, {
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
