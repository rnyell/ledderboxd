import { CircleUserIcon } from "lucide-react";
import { SearchBox } from "./searchbar";

export function Header() {
  return (
    <header className="py-4 px-6 w-full sticky top-0">
      <div className="flex items-center gap-2">
        <div className="ml-auto">
          <SearchBox />
        </div>
        <div className="p-1.5 rounded-full cursor-pointer">
          <CircleUserIcon className="size-8 stroke-[1.5] stroke-primary-600" />
        </div>
      </div>
    </header>
  );
}
