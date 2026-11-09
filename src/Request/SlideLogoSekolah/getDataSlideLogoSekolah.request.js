import { baseUrl } from "../../Dashboard/utils/config";
import { fetchWithCache } from "../../utils/apiCache";

export async function getDataSlideLogoSekolah() {
  return fetchWithCache(`${baseUrl}/slide-logo-schools/all`, {
    cacheKey: "slide_logo_schools_all",
    ttl: 7 * 24 * 60 * 60 * 1000,
  });
}
