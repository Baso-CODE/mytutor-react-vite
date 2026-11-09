import { baseUrl } from "../../Dashboard/utils/config";
import { fetchWithCache } from "../../utils/apiCache";

export async function getDataListFaq() {
  return fetchWithCache(`${baseUrl}/faqs/lists/all`, {
    cacheKey: "faq_lists_all",
    ttl: 7 * 24 * 60 * 60 * 1000,
  });
}
