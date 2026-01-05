import { useParams } from "react-router-dom";
import { useQueryApi } from "@/queries/movies/get-details";
import {
  formatLongNumber,
  formatRuntime,
  getMovieDirector,
  setImageSrc,
} from "@/lib/utils";

export function MovieDetailsPage() {
  const { id } = useParams();
  const { data } = useQueryApi(id!);

  if (!data) {
    return;
  }

  // console.log(data);

  return (
    <div>
      <section className="poster-wrapper isolated-stack ::after-abs">
        <div
          className="bg-poster"
          style={{
            backgroundImage: `url(${setImageSrc(data.backdrop_path, "w500")})`,
          }}
        />
        <div className="main-details flex-col w-full">
          <h1 className="main-title">{data.title}</h1>
          <div className="details">
            <span className="release-date">
              {data.release_date.slice(0, 4)}
            </span>
            <span className="runtime">{formatRuntime(data.runtime)}</span>
            {/* <Genres
              genres={data.genres}
              media="movie"
              shape="chip"
              className="color-neutral-300"
            /> */}
          </div>
          {/* <Overview text={data.overview} lines="5" className="mb-8 text-base" /> */}
          <div className="cta-btns flex">
            {/* <WatchButton
              item={{ id, title, media }}
              className="rounded-full"
              text="Watch"
              size="xl"
              iconSize="xl"
            /> */}
            {/* <FaveButton item={{ id, media }} /> */}
            {/* <BookmarkButton
              item={{ id, media }}
              className="rounded-full"
              variant="outline-bold"
              size="xl"
              iconSize="xl"
            /> */}
          </div>
        </div>
      </section>
      <section className="details-wrapper flex-col">
        <div className="information-table">
          <div className="col col-1">
            {/* <Rates extId={data.imdb_id} variant="verbose" /> */}
            <dl>
              <div className="td">
                <dt>Director:</dt>
                <dd>
                  <p className="w-max">{getMovieDirector(data.credits.crew)}</p>
                </dd>
              </div>
              <div className="td">
                <dt>
                  {data.production_countries?.length > 1
                    ? "Countries:"
                    : "Country:"}
                </dt>
                <dd>
                  {/* <Countries countries={data.production_countries} /> */}
                </dd>
              </div>
              <div className="td">
                {/* <dt>
                  {data.spoken_languages?.length > 1
                    ? "Languages:"
                    : "Language:"}
                </dt> */}
                <dd>{/* <Languages languages={data.spoken_languages} /> */}</dd>
              </div>
              <div className="td">
                <dt>
                  {data.production_companies?.length > 1
                    ? "Companies:"
                    : "Company:"}
                </dt>
                <dd>
                  {/* <Companies companies={data.production_companies} /> */}
                </dd>
              </div>
              <div className="td">
                <dt>Budget:</dt>
                <dd>{formatLongNumber(data.budget)}</dd>
              </div>
              <div className="td">
                <dt>Revenue:</dt>
                <dd>{formatLongNumber(data.revenue)}</dd>
              </div>
            </dl>
          </div>
          <div className="col col-2">
            <figure className="img-poster">
              <img src={`${setImageSrc(data.poster_path, "w500")})`} />
            </figure>
          </div>
        </div>
        {/* <Casts
          casts={data.credits.cast}
          count={11}
          variant="list"
          mode="profile"
          headingText="Casts"
        /> */}
        <div className="visuals">
          {/* <Trailers videos={data.videos} />
          <Pictures images={data.images} /> */}
        </div>
        <div className="related-content">
          <h4 className="heading">More Like This</h4>
          <div className="related-movies">
            {/* <Snap.Container className="h-full">
              {data.recommendations.results.slice(0, 9).map((movie) => (
                <Snap.Item key={movie.id}>
                  <MovieCard result={movie} media={media} variant="common" />
                </Snap.Item>
              ))}
            </Snap.Container> */}
          </div>
        </div>
      </section>
    </div>
  );
}
