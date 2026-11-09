import { baseUrl } from "../../../Dashboard/utils/config";
import { fetchWithCache } from "../../../utils/apiCache";

export async function getDataJumbotronKota() {
  return fetchWithCache(`${baseUrl}/jumbotrons-kota/no-childs`, {
    cacheKey: "jumbotron_kota_no_childs",
    ttl: 7 * 24 * 60 * 60 * 1000,
  });
}
