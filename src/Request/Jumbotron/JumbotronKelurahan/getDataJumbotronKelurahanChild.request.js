import { baseUrl } from "../../../Dashboard/utils/config";

export async function getDataJumbotronKelurahanChild(slug) {
  try {
    const response = await fetch(
      `${baseUrl}/jumbotrons-kelurahan/childs/${slug}`,
      {
        method: "GET",
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal mengambil data kelurahan child");
    }

    return result;
  } catch (error) {
    console.error("❌ Error fetching kelurahan child", error);
    throw error;
  }
}
