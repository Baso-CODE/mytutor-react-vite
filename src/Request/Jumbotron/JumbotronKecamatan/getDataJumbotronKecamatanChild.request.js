import { baseUrl } from "../../../Dashboard/utils/config";

export async function getDataJumbotronKecamatanChild(slug) {
  try {
    const response = await fetch(
      `${baseUrl}/jumbotrons-kecamatan/childs/${slug}`,
      {
        method: "GET",
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal mengambil data kecamatan child");
    }

    return result;
  } catch (error) {
    console.error("❌ Error fetching kecamatan child", error);
    throw error;
  }
}
