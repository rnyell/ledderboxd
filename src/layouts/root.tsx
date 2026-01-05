import { Outlet } from "react-router-dom";
import { Navigation } from "@/components/ui/navigation";

import "@/styles/index.css";
import { Header } from "@/components/ui/header";

export function Root() {
  return (
    <div
      className="grid grid-rows-[auto_1fr] grid-cols-[auto_1fr] gap-x-2 *:min-h-0"
      data-outlet="root-layout"
    >
      <div className="row-[1/2] col-[2/3]">
        <Header />
      </div>
      <div className="row-span-full col-[1/2]">
        <Navigation />
      </div>
      <div className="row-[2/-1] col-[2/-1]">
        <Outlet />
      </div>
    </div>
  );
}
