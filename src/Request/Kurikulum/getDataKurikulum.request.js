import { baseUrl } from "../../Dashboard/utils/config";
import { fetchWithCache } from "../../utils/apiCache";

export async function getDataKurikulum() {
  return fetchWithCache(`${baseUrl}/kurikulums/all`, {
    cacheKey: "kurikulum_all",
    ttl: 7 * 24 * 60 * 60 * 1000,
  });
}
