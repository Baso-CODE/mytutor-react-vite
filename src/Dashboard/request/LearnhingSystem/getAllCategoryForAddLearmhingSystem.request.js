import { baseUrl } from "../../utils/config";

export async function getAllCategoryBelajarForAddLearnhingSystem() {
  try {
    const response = await fetch(
      `${baseUrl}/learning-systems/category-belajar/all`,
      {
        method: "GET",
        // headers: {
        //   Authorization: `Bearer ${token}`, // Tambahkan token jika diperlukan
        // },
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal mengambil kategori belajar.");
    }

    return result;
  } catch (error) {
    console.error("Error fetching category belajar:", error);
    throw error;
  }
}
