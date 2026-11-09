const DEFAULT_TTL = 7 * 24 * 60 * 60 * 1000; // 7 hari

// Mencegah request duplikat ketika beberapa komponen
// memanggil endpoint yang sama secara bersamaan
const pendingRequests = new Map();

function getStoredCache(key) {
  try {
    const raw = localStorage.getItem(key);

    if (!raw) return null;

    const parsed = JSON.parse(raw);

    if (
      !parsed ||
      typeof parsed.timestamp !== "number" ||
      !Object.prototype.hasOwnProperty.call(parsed, "data")
    ) {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

function saveCache(key, data) {
  try {
    localStorage.setItem(
      key,
      JSON.stringify({
        data,
        timestamp: Date.now(),
      }),
    );
  } catch (error) {
    console.warn("Gagal menyimpan cache:", error);
  }
}

export async function fetchWithCache(
  url,
  { cacheKey = url, ttl = DEFAULT_TTL } = {},
) {
  const key = `alfa_api_cache_v1_${cacheKey}`;

  // 1. Periksa cache
  const cached = getStoredCache(key);

  // 2. Jika cache belum expired, langsung gunakan
  if (cached && Date.now() - cached.timestamp < ttl) {
    return cached.data;
  }

  // 3. Hindari request API bersamaan untuk key yang sama
  if (pendingRequests.has(key)) {
    return pendingRequests.get(key);
  }

  // 4. Ambil data terbaru dari API
  const request = (async () => {
    try {
      const response = await fetch(url, {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`Gagal mengambil data API (${response.status})`);
      }

      const result = await response.json();

      // 5. Simpan respons terbaru
      saveCache(key, result);

      return result;
    } catch (error) {
      console.error("❌ API request gagal:", error);

      // 6. Jika API gagal, gunakan cache lama
      if (cached) {
        console.warn("⚠️ Menggunakan cache lama:", key);
        return cached.data;
      }

      throw error;
    } finally {
      pendingRequests.delete(key);
    }
  })();

  pendingRequests.set(key, request);

  return request;
}

// Hapus cache tertentu secara manual
export function clearApiCache(cacheKey) {
  try {
    localStorage.removeItem(`alfa_api_cache_v1_${cacheKey}`);
  } catch (error) {
    console.warn("Gagal menghapus cache:", error);
  }
}
