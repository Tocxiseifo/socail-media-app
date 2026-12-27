const rawApiBaseUrl =
  process.env.API_BASE_URL ??
  process.env.NEXT_PUBLIC_API_BASE_URL ??
  "http://localhost:3300";

export const API_BASE_URL = rawApiBaseUrl.replace(/\/+$/, "");
