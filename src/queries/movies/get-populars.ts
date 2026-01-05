import { useQuery } from "@tanstack/react-query";
import { external } from "@/api/external/client";
import type { MoviesList } from "@/api/external/schema";

async function getPopularMovies(): Promise<MoviesList | null> {
  const res = await external.movie["popular"].$get();
  if (!res.ok) {
    throw new Error("Network response was not ok");
  }
  const data = await res.json();
  return data;
}

export function useQueryApi() {
  return useQuery({
    queryKey: ["popular-movies"],
    queryFn: getPopularMovies,
  });
}
