import "server-only";
import { httpUrl } from "./site-data";

export type LegalLinks = { terms?: string; privacy?: string };

export async function getLegalLinks(): Promise<LegalLinks> {
  const base = httpUrl(process.env.SUPABASE_URL);
  const key = process.env.SUPABASE_ANON_KEY?.trim();
  if (!base || !key) return {};

  const endpoint = new URL("/rest/v1/restaurants", base);
  endpoint.searchParams.set("select", "terms_and_conditions_url,privacy_policy_url");
  endpoint.searchParams.set("id", "eq.goodwoksintra");
  endpoint.searchParams.set("limit", "1");

  try {
    const response = await fetch(endpoint, {
      headers: key.startsWith("sb_publishable_")
        ? { apikey: key }
        : { apikey: key, Authorization: `Bearer ${key}` },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(4500),
    });
    if (!response.ok) return {};

    const rows: unknown = await response.json();
    const row = Array.isArray(rows) ? rows[0] : undefined;

    return {
      terms: httpUrl(row?.terms_and_conditions_url),
      privacy: httpUrl(row?.privacy_policy_url),
    };
  } catch {
    return {};
  }
}
