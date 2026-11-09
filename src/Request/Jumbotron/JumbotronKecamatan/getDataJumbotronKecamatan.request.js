import { baseUrl } from "../../../Dashboard/utils/config";
import { fetchWithCache } from "../../../utils/apiCache";

export async function getDataJumbotronKecamatan() {
  return fetchWithCache(`${baseUrl}/jumbotrons-kecamatan/no-childs`, {
    cacheKey: "jumbotron_kecamatan_no_childs",
    ttl: 7 * 24 * 60 * 60 * 1000,
  });
}
