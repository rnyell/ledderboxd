import type { Genre } from "@/api/external/schema";
import { Link } from "react-router-dom";

interface Props {
  genres: Genre[];
  type: "chip" | "list";
}

export function Genres({ genres, type }: Props) {
  const Element = type === "chip" ? Link : "span";

  return (
    <div
      className="group inline-flex items-center gap-2 text-neutral-200"
      data-type={type}
    >
      {genres.map((genre) => (
        <Element
          className="shrink-0 whitespace-nowrap group-data-[type=chip]:py-2.5 group-data-[type=chip]:px-4 group-data-[type=chip]:bg-primary-100/25 group-data-[type=chip]:backdrop-blur-[3px] group-data-[type=chip]:rounded-full group-data-[type=chip]:cursor-pointer [transition:background-color] group-data-[type=list]:text-primary-700 [&:last-child>i]:hidden"
          to={`/discover/genres?id=${genre.id}&page=1`}
          key={genre.id}
        >
          {genre.name}
          {type === "list" && <i>,</i>}
        </Element>
      ))}
    </div>
  );
}
