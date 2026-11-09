import { baseUrl } from "../../../Dashboard/utils/config";
import { fetchWithCache } from "../../../utils/apiCache";

export async function getDataJumbotronKabupaten() {
  return fetchWithCache(`${baseUrl}/jumbotrons-kabupaten/no-childs`, {
    cacheKey: "jumbotron_kabupaten_no_childs",
    ttl: 7 * 24 * 60 * 60 * 1000,
  });
}
