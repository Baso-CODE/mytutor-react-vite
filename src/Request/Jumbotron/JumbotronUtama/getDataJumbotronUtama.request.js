import { baseUrl } from "../../../Dashboard/utils/config";

export async function getDataJumbotron() {
  try {
    const response = await fetch(`${baseUrl}/jumbotrons/all`, {
      method: "GET",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal mengambil data jumbotron");
    }

    return result;
  } catch (error) {
    console.error("❌ Error fetching jumbotron", error);
    throw error;
  }
}
