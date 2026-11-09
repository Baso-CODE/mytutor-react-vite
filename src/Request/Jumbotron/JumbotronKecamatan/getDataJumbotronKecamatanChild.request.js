import { baseUrl } from "../../../Dashboard/utils/config";
import { fetchWithCache } from "../../../utils/apiCache";

export async function getDataJumbotronKecamatanChild(slug) {
  if (!slug) {
    throw new Error("Slug kecamatan wajib diisi");
  }

  const encodedSlug = encodeURIComponent(slug);

  return fetchWithCache(
    `${baseUrl}/jumbotrons-kecamatan/childs/${encodedSlug}`,
    {
      cacheKey: `jumbotron_kecamatan_child_${encodedSlug}`,
      ttl: 7 * 24 * 60 * 60 * 1000,
    },
  );
}
