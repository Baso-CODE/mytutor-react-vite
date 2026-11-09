import { baseUrl } from "../../Dashboard/utils/config";
import { fetchWithCache } from "../../utils/apiCache";

export async function getDataAlasanMemilihAlfa() {
  return fetchWithCache(`${baseUrl}/alasan-memilih-alfas/all`, {
    cacheKey: "alasan_memilih_alfa_all",
    ttl: 7 * 24 * 60 * 60 * 1000,
  });
}
