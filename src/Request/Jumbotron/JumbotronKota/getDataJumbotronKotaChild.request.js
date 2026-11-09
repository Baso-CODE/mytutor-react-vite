import { baseUrl } from "../../../Dashboard/utils/config";
import { fetchWithCache } from "../../../utils/apiCache";

export async function getDataJumbotronKotaChild(slug) {
  if (!slug) {
    throw new Error("Slug kota child wajib diisi");
  }

  const encodedSlug = encodeURIComponent(slug);

  return fetchWithCache(`${baseUrl}/jumbotrons-kota/childs/${encodedSlug}`, {
    cacheKey: `jumbotron_kota_child_${encodedSlug}`,
    ttl: 7 * 24 * 60 * 60 * 1000,
  });
}
