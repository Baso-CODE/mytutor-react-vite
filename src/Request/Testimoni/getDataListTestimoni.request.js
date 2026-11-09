import { baseUrl } from "../../Dashboard/utils/config";
import { fetchWithCache } from "../../utils/apiCache";

export async function getDataListTestimoni() {
  return fetchWithCache(`${baseUrl}/testimonis/all`, {
    cacheKey: "testimoni_list_all",
    ttl: 7 * 24 * 60 * 60 * 1000,
  });
}
