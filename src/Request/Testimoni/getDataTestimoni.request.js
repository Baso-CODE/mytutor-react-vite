import { baseUrl } from "../../Dashboard/utils/config";
import { fetchWithCache } from "../../utils/apiCache";

export async function getDataTestimoni() {
  return fetchWithCache(`${baseUrl}/testimonis/parent-testimoni/all`, {
    cacheKey: "testimoni_parent_all",
    ttl: 7 * 24 * 60 * 60 * 1000,
  });
}
