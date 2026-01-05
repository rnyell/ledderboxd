import { useLocation } from "react-router-dom";
import { useQueryApi } from "@/queries/movies/search-movie";
import { ResultCard } from "@/components/shared/cards";

export function Search() {
  const { search } = useLocation();
  const searchParams = new URLSearchParams(search);
  const query = searchParams.get("q");

  const { data, status } = useQueryApi(query);

  if (status === "pending") {
    return <div>loading...</div>;
  }

  if (!data) {
    return <div>error</div>;
  }

  console.log(data);

  return (
    <div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(0,200px))] gap-4">
        {data.results.map((movie) => (
          <ResultCard movie={movie} key={movie.id} />
        ))}
      </div>
    </div>
  );
}
