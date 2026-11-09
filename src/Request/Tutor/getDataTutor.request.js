import { baseUrl } from "../../Dashboard/utils/config";
import { fetchWithCache } from "../../utils/apiCache";

export async function getDataTutorRequest() {
  return fetchWithCache(`${baseUrl}/tutors/all`, {
    cacheKey: "tutors_all",
    ttl: 7 * 24 * 60 * 60 * 1000,
  });
}
