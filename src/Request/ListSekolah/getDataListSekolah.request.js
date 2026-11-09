import { baseUrl } from "../../Dashboard/utils/config";
import { fetchWithCache } from "../../utils/apiCache";

export async function getDataListSekolah() {
  return fetchWithCache(`${baseUrl}/list-scools/all`, {
    cacheKey: "list_sekolah_all",
    ttl: 7 * 24 * 60 * 60 * 1000,
  });
}
