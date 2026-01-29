import { baseUrl } from "../../utils/config";

export async function getAllCTABottomRequest(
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

    const ctaBottom = await fetch(
      `${baseUrl}/cta-bottoms/?${params.toString()}`
    );
    const result = await ctaBottom.json();
    return result;
  } catch (error) {
    console.error("Error fetching CTA Bottom:", error);
    throw error;
  }
}
