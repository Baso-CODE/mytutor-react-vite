import { baseUrl } from "../../Dashboard/utils/config";
import { fetchWithCache } from "../../utils/apiCache";

export async function getDataListGalleryBelajar() {
  return fetchWithCache(`${baseUrl}/gallery-belajars/all`, {
    cacheKey: "gallery_belajar_list_all",
    ttl: 7 * 24 * 60 * 60 * 1000,
  });
}
