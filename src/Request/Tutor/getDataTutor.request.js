import { baseUrl } from "../../Dashboard/utils/config";

export async function getDataTutorRequest() {
  try {
    const response = await fetch(`${baseUrl}/tutors/all`, {
      method: "GET",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal mengambil data tutor");
    }

    return result;
  } catch (error) {
    console.error("❌ Error fetching tutor", error);
    throw error;
  }
}
