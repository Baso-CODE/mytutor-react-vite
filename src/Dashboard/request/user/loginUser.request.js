import { baseUrl } from "../../utils/config";

export async function loginUserRequest(loginData) {
  try {
    const response = await fetch(`${baseUrl}/users/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(loginData),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Terjadi kesalahan saat login.");
    }

    return result;
  } catch (error) {
    console.error("Error logging in:", error);
    throw error;
  }
}
