import { baseUrl } from "../../../Dashboard/utils/config";

export async function getDataJumbotronKabupatenChild(slug) {
  try {
    const response = await fetch(
      `${baseUrl}/jumbotrons-kabupaten/childs/${slug}`,
      {
        method: "GET",
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal mengambil data kabupaten child");
    }

    return result;
  } catch (error) {
    console.error("❌ Error fetching kabupaten child", error);
    throw error;
  }
}
