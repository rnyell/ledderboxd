import { useEffect, useState } from "react";
import { useQueryApi } from "@/queries/movies/get-populars";
import HeroSection from "./hero-section";
import Carousel from "./carousel";

export function HomePage() {
  const { data, error } = useQueryApi();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    // let intervalId: NodeJS.Timeout;
    // if (data?.results) {
    //   intervalId = setInterval(() => {
    //     setIndex((prev) => (prev + 1) % data?.results.length);
    //   }, 5000);
    // }
    // () => clearInterval(intervalId);
  }, [data]);

  const showNext = (i = 1) => {
    if (!data) return;
    setIndex((index + i) % data.results.length);
  };

  const showPrev = (i = 1) => {
    if (!data) return;
    if (index - i === -1) {
      setIndex(data.results.length - 1);
      return;
    }
    setIndex(index - i);
  };

  if (error) {
    console.log(error);
  }

  if (!data) {
    return <div>{null}</div>;
  }

  const currentMovie = data.results[index];
  const movieId = String(currentMovie?.id);

  return (
    <div className="">
      <HeroSection movieId={movieId} showNext={showNext} showPrev={showPrev} />
      <Carousel index={index} showNext={showNext} showPrev={showPrev} />
    </div>
  );
}
