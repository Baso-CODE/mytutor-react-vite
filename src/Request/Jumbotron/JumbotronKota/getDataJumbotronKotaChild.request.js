import { baseUrl } from "../../../Dashboard/utils/config";

export async function getDataJumbotronKotaChild(slug) {
  try {
    const response = await fetch(`${baseUrl}/jumbotrons-kota/childs/${slug}`, {
      method: "GET",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal mengambil data kota child");
    }

    return result;
  } catch (error) {
    console.error("❌ Error fetching kota child", error);
    throw error;
  }
}
