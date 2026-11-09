import { baseUrl } from "../../Dashboard/utils/config";
import { fetchWithCache } from "../../utils/apiCache";

export async function getDataListAlurPendaftaran() {
  return fetchWithCache(`${baseUrl}/alur-pendaftarans/lists/all`, {
    cacheKey: "alur_pendaftaran_lists_all",
    ttl: 7 * 24 * 60 * 60 * 1000,
  });
}
