import { setImageSrc } from "@/lib/utils";
import { useBreakpoint } from "@/hooks/use-breakpoint";
import type { MovieSummary } from "@/api/external/schema";

interface ResultProps {
  movie: MovieSummary;
}

export function ResultCard({ movie }: ResultProps) {
  const { breakpoint } = useBreakpoint();

  return (
    <div className="flex flex-col">
      <div
        className="group peer w-50 relative overflow-clip rounded-3xl *:pointer-events-none"
        data-hover="false"
        onMouseEnter={(e) => {
          e.currentTarget.dataset.hover = "true";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.dataset.hover = "false";
        }}
      >
        <div>{/* touch devices's btn for hover */}</div>
        <figure className="w-full overflow-hidden rounded-[inherit]">
          <img src={setImageSrc(movie.poster_path!, "w500")} />
        </figure>
        <div className="p-3 absolute inset-0 opacity-0 bg-linear-120 from-neutral-800/50 to-neutral-700/35 backdrop-blur-2xs group-data-[hover=true]:animate-fade-in group-data-[hover=false]:animate-fade-out animation-delay-200">
          <div>
            <h5 className="my-2 text-lg font-semibold">{movie.title}</h5>
            <p className="line-clamp-4">{movie.overview}</p>
          </div>
          <div>{/* btns */}</div>
        </div>
      </div>
      <div className="px-1 peer-data-[hover=true]:-translate-y-15 peer-data-[hover=true]:animate-fade-out peer-data-[hover=true]:pointer-events-none transition-transform">
        <h4 className="truncate text-xl font-semibold font-ubuntu">
          {movie.title}
        </h4>
        <p className="text-primary-800 font-medium">
          {movie.release_date.slice(0, 4)}
        </p>
      </div>
    </div>
  );
}

export function CommonCard() {
  return (
    <div>
      <div></div>
    </div>
  );
}
