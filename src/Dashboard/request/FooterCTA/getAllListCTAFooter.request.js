import { baseUrl } from "../../utils/config";

export async function getAllListCTABottomRequest(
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

    const ctaBottomList = await fetch(
      `${baseUrl}/cta-bottoms/lists/?${params.toString()}`
    );
    const result = await ctaBottomList.json();
    return result;
  } catch (error) {
    console.error("Error fetching List CTA Bottom:", error);
    throw error;
  }
}
