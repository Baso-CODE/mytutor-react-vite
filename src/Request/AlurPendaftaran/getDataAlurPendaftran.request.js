import { baseUrl } from "../../Dashboard/utils/config";
import { fetchWithCache } from "../../utils/apiCache";

export async function getDataAlurPendaftaran() {
  return fetchWithCache(`${baseUrl}/alur-pendaftarans/all`, {
    cacheKey: "alur_pendaftaran_all",
    ttl: 7 * 24 * 60 * 60 * 1000,
  });
}
