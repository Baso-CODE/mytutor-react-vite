import { baseUrl } from "../../Dashboard/utils/config";
import { fetchWithCache } from "../../utils/apiCache";

export async function getDataListKeunggulan() {
  return fetchWithCache(`${baseUrl}/keunggulans/all`, {
    cacheKey: "keunggulan_list_all",
    ttl: 7 * 24 * 60 * 60 * 1000,
  });
}
