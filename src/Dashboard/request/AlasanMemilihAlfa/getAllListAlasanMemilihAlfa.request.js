import { baseUrl } from "../../utils/config";

export async function getAllListsAlasanMemilihAlfaRequest(
  page,
  limit,
  searchQuery,
  startDate,
  endDate
) {
  try {
    const params = new URLSearchParams();
    params.append("page", page);
    params.append("limit", limit);

    if (searchQuery) {
      params.append("search", searchQuery);
    }

    if (startDate) {
      params.append("startDate", startDate);
    }

    if (endDate) {
      params.append("endDate", endDate);
    }

    const categoryBelajar = await fetch(
      `${baseUrl}/alasan-memilih-alfas/lists/?${params.toString()}`
    );
    const result = await categoryBelajar.json();
    return result;
  } catch (error) {
    console.error("Error fetching list alasan memilih alfa:", error);
    throw error;
  }
}
