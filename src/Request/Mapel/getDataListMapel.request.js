import { baseUrl } from "../../Dashboard/utils/config";
import { fetchWithCache } from "../../utils/apiCache";

export async function getDataListMapel() {
  return fetchWithCache(`${baseUrl}/tutors/mapels/all`, {
    cacheKey: "tutors_mapels_all",
    ttl: 7 * 24 * 60 * 60 * 1000,
  });
}
