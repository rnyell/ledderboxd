import { useState } from "react";
import { setImageSrc } from "@/lib/utils";
import type { Cast } from "@/api/external/schema";
import { ChevronsRightIcon } from "lucide-react";

interface Props {
  casts: Cast[];
  type: "scrollable" | "collapsable" | "namesonly";
}

const CLOSE_ITEMS_COUNT = 3;
const OPEN_ITEMS_COUNT = 6;

export function Casts({ casts, type }: Props) {
  const [open, setOpen] = useState(false);

  switch (type) {
    case "scrollable": {
      return (
        <ul className="p-2 w-full flex items-start gap-6 overflow-x-scroll overflow-y-clip scrollbar-thin">
          {casts.slice(0, 12).map((cast) => (
            <li
              className="w-18 flex flex-col items-center gap-1 *:shrink-0 *:min-h-0 text-center"
              key={cast.id}
            >
              <figure className="size-18 rounded-full outline-2 outline-primary-100">
                <img
                  className="size-full object-[0_15%] rounded-[inherit]"
                  src={setImageSrc(cast.profile_path!, "w154")}
                />
              </figure>
              <div className="w-min max-h-12 text-sm font-medium">
                {cast.name}
              </div>
            </li>
          ))}
        </ul>
      );
    }
    case "collapsable": {
      const count = open ? OPEN_ITEMS_COUNT : CLOSE_ITEMS_COUNT;

      return (
        <div
          className="group flex items-start *:shrink-0"
          data-state={open ? "open" : "close"}
        >
          <ul className="flex items-start">
            {casts.slice(0, count).map((cast) => (
              <li
                className="-ml-6 first:ml-0 w-12 flex flex-col items-center gap-1 *:shrink-0 *:min-h-0 text-center group-data-[state=open]:ml-5 group-data-[state=open]:scale-110"
                key={cast.id}
              >
                <figure className="size-12 rounded-full outline-2 outline-primary-100">
                  <img
                    className="size-full object-[0_15%] rounded-[inherit]"
                    src={setImageSrc(cast.profile_path!, "w154")}
                  />
                </figure>
                <div className="w-min h-8 hidden text-[60%] group-data-[state=open]:block">
                  {cast.name}
                </div>
              </li>
            ))}
          </ul>
          <div
            className="-ml-8 size-12 shrink-0 flex-center rounded-full bg-neutral-700/25 backdrop-blur-xs outline-2 outline-primary-200 cursor-pointer group-data-[state=open]:ml-5 group-data-[state=open]:scale-110"
            role="button"
            onClick={() => setOpen(!open)}
          >
            <ChevronsRightIcon className="size-6 stroke-neutral-300" />
          </div>
        </div>
      );
    }
    case "namesonly": {
      return (
        <div>
          <div></div>
        </div>
      );
    }
  }
}
