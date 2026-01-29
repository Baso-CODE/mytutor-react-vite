import { baseUrl } from "../../../Dashboard/utils/config";

export async function getDataJumbotronKabupaten() {
  try {
    const response = await fetch(`${baseUrl}/jumbotrons-kabupaten/no-childs`, {
      method: "GET",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.message || "Gagal mengambil data Jumbotron kabupaten"
      );
    }

    return result;
  } catch (error) {
    console.error("❌ Error fetching Jumbotron kabupaten", error);
    throw error;
  }
}
