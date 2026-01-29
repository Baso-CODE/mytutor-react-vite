import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function createSlideLogoSekolahRequest(formData) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(`${baseUrl}/slide-logo-schools/create`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal menambahkan Slide Logo Sekolah");
    }

    return result;
  } catch (error) {
    console.error("Error creating Slide Logo Sekolah:", error);
    throw error;
  }
}
