const apiUrl =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1";
if (!["http:", "https:"].includes(new URL(apiUrl).protocol))
  throw new Error("NEXT_PUBLIC_API_URL phải dùng HTTP(S)");
export const env = {
  API_URL: apiUrl.replace(/\/+$/, "") + "/",
  SOCKET_URL: process.env.NEXT_PUBLIC_SOCKET_URL || new URL(apiUrl).origin,
  ROLE_ID: process.env.NEXT_PUBLIC_ROLE_ID,
  SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || "https://mgta.vn",
};
