import { baseUrl } from "../../Dashboard/utils/config";
import { fetchWithCache } from "../../utils/apiCache";

export async function getDataStatistikAlfa() {
  return fetchWithCache(`${baseUrl}/statistik-alfas/all`, {
    cacheKey: "statistik_alfa_all",
    ttl: 7 * 24 * 60 * 60 * 1000,
  });
}
