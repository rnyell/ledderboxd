const API_KEY = process.env.TMDB_API_KEY!;

export function setUrlPath(path: string, params: Record<string, string>) {
  const base = "https://api.themoviedb.org";
  const url = new URL(path, base);
  url.searchParams.set("api_key", API_KEY);
  for (const p in params) {
    if (params[p] && Object.hasOwn(params, p)) {
      url.searchParams.set(p, params[p]);
    }
  }
  url.searchParams.set("region", "US");
  url.searchParams.set("language", "en-US");
  url.searchParams.set("original_language", "en");
  url.searchParams.set("with_original_language", "en");
  return url;
}
