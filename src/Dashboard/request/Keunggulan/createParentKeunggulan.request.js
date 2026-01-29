import { baseUrl } from "../../utils/config";
import Cookies from "js-cookie";

export async function createParentKeunggulanRequest(formData) {
  try {
    const token = Cookies.get("token_auth");
    const response = await fetch(
      `${baseUrl}/keunggulans/parent-keunggulan/create`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Gagal menambahkan keunggulan.");
    }

    return result;
  } catch (error) {
    console.error("Error creating keunggulan :", error);
    throw error;
  }
}
