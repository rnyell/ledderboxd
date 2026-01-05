import { Link } from "react-router-dom";
import {
  DotIcon,
  ExternalLinkIcon,
  ListPlusIcon,
  PlayIcon,
} from "lucide-react";
import { useQueryApi } from "@/queries/movies/get-details";
import { setImageSrc } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Casts } from "@/components/shared/casts";
import { Genres } from "@/components/shared/genres";
import { Rate } from "@/components/shared/rate";

interface Props {
  movieId: string;
  showPrev: () => void;
  showNext: () => void;
}

export default function HeroSection({ movieId }: Props) {
  const { data } = useQueryApi(String(movieId));

  if (!data) {
    return null;
  }

  return (
    <div className="p-4">
      <div className="grid grid-cols-4 grid-rows-3 gap-2">
        <div className="row-span-full col-[1/4]">
          <div className="@container/grid py-6 px-8 w-full aspect-video relative isolate z-0 grid grid-cols-5 grid-rows-5 rounded-[2.75rem] outline-1 outline-solid outline-primary-300/50">
            <div
              className="absolute -inset-3 -z-10 bg-cover bg-no-repeat rounded-[inherit] opacity-60 blur-xl grayscale-30"
              style={{
                backgroundImage: `url(${setImageSrc(
                  data.backdrop_path,
                  "original"
                )})`,
              }}
            />
            <div
              className="absolute inset-0 -z-10 bg-cover bg-position-[50%_15%] bg-no-repeat rounded-[inherit] after:absolute after:inset-0 after:bg-[linear-gradient(195deg,transparent,rgb(20_23_26/90%)_95%)] after:rounded-[inherit]"
              style={{
                backgroundImage: `url(${setImageSrc(
                  data.backdrop_path,
                  "original"
                )})`,
              }}
            />
            <div className="pt-1 row-span-full col-span-full">
              <Casts casts={data.credits.cast} type="collapsable" />
            </div>
            <div className="row-[3/5] col-[1/5]">
              <div className="w-9/10 text-6xl font-medium font-ubuntu line-clamp-2">
                {data.title}
              </div>
              <div className="pt-6 flex items-center gap-4">
                <div className="text-2xl font-medium">
                  {data.release_date.slice(0, 4)}
                </div>
                <DotIcon className="size-9 stroke-neutral-400" />
                <Rate rate={data.vote_average} variants="star" />
                <DotIcon className="size-9 stroke-neutral-400" />
                <Genres genres={data.genres} type="chip" />
              </div>
            </div>
            <div className="row-[5/6] col-span-full self-center flex items-center gap-4">
              <Link to="/watch">
                <Button
                  className="text-primary-100 hover:text-primary-50 bg-primary-900 hover:bg-primary-800"
                  size="xl"
                >
                  <PlayIcon className="size-6 fill-current" />
                  <span className="text-lg">Watch</span>
                </Button>
              </Link>
              <Link to={`/movie/${movieId}`}>
                <Button
                  className="text-primary-800 bg-primary-800/5 outline-1 outline-solid outline-neutral-600/75 backdrop-blur-xs"
                  size="xl"
                >
                  <ExternalLinkIcon className="size-6" />
                  <span className="text-lg">Details</span>
                </Button>
              </Link>
              <Button
                className="text-primary-800 bg-primary-800/5 outline-1 outline-solid outline-neutral-600/75 backdrop-blur-xs"
                size="xl"
              >
                <ListPlusIcon className="size-6" />
                <span className="text-lg">Save</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
