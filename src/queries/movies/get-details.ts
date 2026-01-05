import { useQuery } from "@tanstack/react-query";
import { external } from "@/api/external/client";
import type { MovieDetails } from "@/api/external/schema";

export async function getMovieDetails(id: string): Promise<MovieDetails> {
  const res = await external.movie.details[":id"].$get({
    param: { id },
  });
  if (!res.ok) {
    throw new Error("Network response was not ok");
  }
  const data = await res.json();
  return data;
}

export function useQueryApi(id: string) {
  return useQuery({
    queryKey: ["movie-details", id],
    queryFn: () => getMovieDetails(id),
  });
}
