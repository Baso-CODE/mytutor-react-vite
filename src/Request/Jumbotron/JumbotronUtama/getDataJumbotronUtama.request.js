import { baseUrl } from "../../../Dashboard/utils/config";
import { fetchWithCache } from "../../../utils/apiCache";

export async function getDataJumbotron() {
  return fetchWithCache(`${baseUrl}/jumbotrons/all`, {
    cacheKey: "jumbotron_all",
    ttl: 7 * 24 * 60 * 60 * 1000,
  });
}
