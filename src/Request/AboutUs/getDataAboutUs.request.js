import { baseUrl } from "../../Dashboard/utils/config";
import { fetchWithCache } from "../../utils/apiCache";

export async function getDataAboutUs() {
  return fetchWithCache(`${baseUrl}/about-us-alfas/all`, {
    cacheKey: "about_us_alfa_all",
    ttl: 7 * 24 * 60 * 60 * 1000,
  });
}
