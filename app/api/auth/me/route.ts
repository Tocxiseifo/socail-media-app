import { API_BASE_URL } from "@/lib/api/config";
import { getRequestCookieHeader } from "@/lib/api/server";

// Guests are expected on public pages; treat the backend's 401 for the
// session probe as "no user" so it does not surface as a console error.
export async function GET() {
  const cookie = await getRequestCookieHeader();
  const response = await fetch(`${API_BASE_URL}/api/auth/me`, {
    headers: cookie ? { cookie } : undefined,
    cache: "no-store",
  });

  if (response.status === 401) {
    return Response.json({ user: null });
  }

  const body = await response.text();
  return new Response(body, {
    status: response.status,
    headers: {
      "content-type":
        response.headers.get("content-type") ?? "application/json",
    },
  });
}
