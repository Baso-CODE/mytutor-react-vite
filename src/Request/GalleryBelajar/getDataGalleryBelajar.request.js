import { baseUrl } from "../../Dashboard/utils/config";
import { fetchWithCache } from "../../utils/apiCache";

export async function getDataGalleryBelajar() {
  return fetchWithCache(
    `${baseUrl}/gallery-belajars/parent-gallery-belajar/all`,
    {
      cacheKey: "gallery_belajar_parent_all",
      ttl: 7 * 24 * 60 * 60 * 1000,
    },
  );
}
