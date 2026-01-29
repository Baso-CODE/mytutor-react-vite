import { baseUrl } from "../../utils/config";

export async function getAllListAlurPendaftaranRequest(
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

    const asalSekolahResponse = await fetch(
      `${baseUrl}/alur-pendaftarans/lists/?${params.toString()}`
    );
    const result = await asalSekolahResponse.json();
    return result;
  } catch (error) {
    console.error("Error fetching alasan memilih alfa:", error);
    throw error;
  }
}
