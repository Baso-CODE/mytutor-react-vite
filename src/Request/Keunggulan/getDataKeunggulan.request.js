import { baseUrl } from "../../Dashboard/utils/config";
import { fetchWithCache } from "../../utils/apiCache";

export async function getDataKeunggulan() {
  return fetchWithCache(`${baseUrl}/keunggulans/parent-keunggulan/all`, {
    cacheKey: "keunggulan_parent_all",
    ttl: 7 * 24 * 60 * 60 * 1000,
  });
}
