import { StarIcon, BoxIcon } from "lucide-react";
import { formatRate } from "@/lib/utils";

interface Props {
  rate: number;
  variants: "star" | "square" | "verbose";
}

const verboseRateList = [
  { name: "imdb", icon1: BoxIcon, icon2: BoxIcon },
  { name: "rotten", icon1: BoxIcon, icon2: BoxIcon },
  { name: "metacritic", icon1: BoxIcon, icon2: BoxIcon },
];

export function Rate({ rate, variants }: Props) {
  switch (variants) {
    case "star": {
      return (
        <div className="inline-flex items-center gap-1.5 text-neutral-300 select-none">
          <span className="text-xl font-semibold">{formatRate(rate)}</span>
          <StarIcon className="size-5 fill-current" />
        </div>
      );
    }
    case "square": {
      return (
        <div className="w-10 aspect-square flex-center rounded-md bg-amber-400 select-none">
          <span className="text-lg font-bold text-neutral-950">
            {formatRate(rate)}
          </span>
        </div>
      );
    }
    case "verbose": {
      return (
        <div className="flex items-center select-none">
          {verboseRateList.map((r) => (
            <div className="flex flex-col items-center" key={r.name}>
              <div>{<r.icon1 />}</div>
              <div>{r.name}</div>
            </div>
          ))}
        </div>
      );
    }
  }
}
