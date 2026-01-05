import { useLayoutEffect, useState } from "react";

type Breakpoint = "xs" | "sm" | "md" | "lg" | "xl";

const XL = 1536;
const LG = 1024;
const MD = 768;
const SM = 640;
// const XS = 480;

function getBreakpoint(w: number): Breakpoint {
  if (w >= XL) {
    return "xl";
  } else if (w >= LG) {
    return "lg";
  } else if (w >= MD) {
    return "md";
  } else if (w >= SM) {
    return "sm";
  } else {
    return "xs";
  }
}

export function useBreakpoint() {
  const [width, setWidth] = useState(window.innerWidth);
  const [breakpoint, setBreakpoint] = useState(() =>
    getBreakpoint(window.innerWidth)
  );

  useLayoutEffect(() => {
    let timeoutId: NodeJS.Timeout;

    function resizeHandler() {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setWidth(window.innerWidth);
        setBreakpoint(getBreakpoint(window.innerWidth));
      }, 50);
    }

    window.addEventListener("resize", resizeHandler);

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("resize", resizeHandler);
    };
  }, []);

  return { width, breakpoint };
}
