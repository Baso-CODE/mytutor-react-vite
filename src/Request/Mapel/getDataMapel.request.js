import { baseUrl } from "../../Dashboard/utils/config";
import { fetchWithCache } from "../../utils/apiCache";

export async function getDataMapel() {
  return fetchWithCache(`${baseUrl}/tutors/parent-mapels/all`, {
    cacheKey: "tutors_parent_mapels_all",
    ttl: 7 * 24 * 60 * 60 * 1000,
  });
}
