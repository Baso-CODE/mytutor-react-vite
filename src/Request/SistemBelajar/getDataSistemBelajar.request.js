import { baseUrl } from "../../Dashboard/utils/config";
import { fetchWithCache } from "../../utils/apiCache";

export async function getDataSistemBelajar() {
  return fetchWithCache(`${baseUrl}/learning-systems/all`, {
    cacheKey: "learning_systems_all",
    ttl: 7 * 24 * 60 * 60 * 1000,
  });
}
