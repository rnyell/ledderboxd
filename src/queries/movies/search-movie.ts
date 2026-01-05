import { useQuery } from "@tanstack/react-query";
import { external } from "@/api/external/client";

export async function getResults(query: string | null) {
  if (!query) return;
  const res = await external.movie.search.$post({
    json: { query: query.trim().toLowerCase() },
  });
  if (!res.ok) {
    throw new Error("Network response was not ok");
  }
  const data = await res.json();
  return data;
}

export function useQueryApi(query: string | null) {
  return useQuery({
    queryKey: ["search-result", query],
    queryFn: () => getResults(query),
    enabled: !!query,
  });
}
