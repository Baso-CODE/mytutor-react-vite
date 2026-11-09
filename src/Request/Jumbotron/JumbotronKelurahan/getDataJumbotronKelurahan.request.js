import { baseUrl } from "../../../Dashboard/utils/config";
import { fetchWithCache } from "../../../utils/apiCache";

export async function getDataJumbotronKelurahan() {
  return fetchWithCache(`${baseUrl}/jumbotrons-kelurahan/no-childs`, {
    cacheKey: "jumbotron_kelurahan_no_childs",
    ttl: 7 * 24 * 60 * 60 * 1000,
  });
}
