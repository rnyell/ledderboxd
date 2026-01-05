import { twMerge } from "tailwind-merge";
import { cx } from "class-variance-authority";
import type { ClassValue } from "class-variance-authority/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(cx(inputs));
}

import type { Crew, Genre } from "@/api/external/schema";
import { MOVIE_GENRES, SERIES_GENRES } from "@/api/external/consts";

export function setImageSrc(
  path: string,
  size: "w154" | "w500" | "original"
): string {
  /**
   * "w154" -> casts
   * "w500" & "orginal" -> backdrops/posters
   */
  const base = "https://image.tmdb.org/t/p/";
  const src = `${base}${size}${path}`;
  return src;
}

export function formatRuntime(runtime: number): string {
  const hours = Math.trunc(runtime / 60);
  const mins = runtime % 60;
  const formatted =
    hours === 0
      ? `${mins} m`
      : mins === 0
      ? `${hours} h`
      : `${hours} h ${mins} m`;
  return formatted;
}

export function formatLongNumber(num: number, precision = 2) {
  const units = [
    { suffix: " T", threshold: 1e12 },
    { suffix: " B", threshold: 1e9 },
    { suffix: " M", threshold: 1e6 },
    { suffix: " K", threshold: 1e3 },
    { suffix: "", threshold: 1 },
  ];
  const found = units.find((unit) => Math.abs(num) >= unit.threshold);
  if (num === 0) {
    return "N/A";
  }
  if (found) {
    const d = num / found.threshold;
    const fixed = Number.isInteger(d) ? d : d.toFixed(precision);
    return fixed + found.suffix;
  } else {
    return num;
  }
}

export function formatRate(rate: number) {
  let rounded = Math.round(rate * 10) / 10;
  if (String(rounded).length === 1) {
    return `${rounded}.0`;
  }
  return rounded;
}

export function formatMovieGenres(genres: Genre[]) {
  return genres.map((genre) => {
    if (genre.name === "Science Fiction") {
      return { id: genre.id, name: "Sci-Fi" };
    } else {
      return genre;
    }
  });
}

export function getGenreNamesFromIds(media: "movie" | "series", ids: number[]) {
  if (media === "movie") {
    return ids.map((id) => ({
      id: id,
      name: MOVIE_GENRES[id as keyof typeof MOVIE_GENRES],
    }));
  } else if (media === "series") {
    return ids.map((id) => ({
      id: id,
      name: SERIES_GENRES[id as keyof typeof SERIES_GENRES],
    }));
  }
}

export function getMovieDirector(crews: Crew[]): string {
  const director = crews.filter((c) => c.job === "Director");
  if (director[0]) {
    return director[0].name;
  } else {
    return "N/A";
  }
}

export const displayedMovieGenres = [
  { name: "Action", id: "28" },
  { name: "Drama", id: "18" },
  { name: "Thrillers", id: "53" },
  { name: "Crime", id: "80" },
  { name: "Sci-Fi", id: "878" },
  { name: "Comedy", id: "35" },
  { name: "Romance", id: "10749" },
  { name: "Musical", id: "10402" },
  { name: "Animation", id: "16" },
];

export const displayedSeriesGenres = [
  { name: "Drama", id: "18" },
  { name: "Action and Adveture", id: "10759" },
  { name: "Sci-Fi and Fantasy", id: "10765" },
  { name: "Comedy", id: "35" },
  { name: "Mystery", id: "9648" },
  { name: "Crime", id: "80" },
];
