import { baseUrl } from "../../../Dashboard/utils/config";
import { fetchWithCache } from "../../../utils/apiCache";

export async function getDataJumbotronKelurahanChild(slug) {
  if (!slug) {
    throw new Error("Slug kelurahan wajib diisi");
  }

  const encodedSlug = encodeURIComponent(slug);

  return fetchWithCache(
    `${baseUrl}/jumbotrons-kelurahan/childs/${encodedSlug}`,
    {
      cacheKey: `jumbotron_kelurahan_child_${encodedSlug}`,
      ttl: 7 * 24 * 60 * 60 * 1000,
    },
  );
}
