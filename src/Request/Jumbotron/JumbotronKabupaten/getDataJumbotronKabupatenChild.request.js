import { baseUrl } from "../../../Dashboard/utils/config";
import { fetchWithCache } from "../../../utils/apiCache";

export async function getDataJumbotronKabupatenChild(slug) {
  if (!slug) {
    throw new Error("Slug kabupaten wajib diisi");
  }

  const encodedSlug = encodeURIComponent(slug);

  return fetchWithCache(
    `${baseUrl}/jumbotrons-kabupaten/childs/${encodedSlug}`,
    {
      cacheKey: `jumbotron_kabupaten_child_${encodedSlug}`,
      ttl: 7 * 24 * 60 * 60 * 1000,
    },
  );
}
