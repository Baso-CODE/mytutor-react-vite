import { baseUrl } from "../../Dashboard/utils/config";
import { fetchWithCache } from "../../utils/apiCache";

export async function getDataListAlsanMemilihAlfa() {
  return fetchWithCache(`${baseUrl}/alasan-memilih-alfas/lists/all`, {
    cacheKey: "alasan_memilih_alfa_lists_all",
    ttl: 7 * 24 * 60 * 60 * 1000,
  });
}
