import { baseUrl } from "../../Dashboard/utils/config";
import { fetchWithCache } from "../../utils/apiCache";

export async function getDataFaq() {
  return fetchWithCache(`${baseUrl}/faqs/parents/all`, {
    cacheKey: "faq_parents_all",
    ttl: 7 * 24 * 60 * 60 * 1000,
  });
}
