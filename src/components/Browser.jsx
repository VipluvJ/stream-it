import {
  useNowPlayingMoviesContext,
  useTopRatedMoviesContext,
  useUpcomingMoviesContext,
} from "../contexts/UseGetMoviesProvider.jsx";
import { API_OPTIONS } from "../utils/constants";
import "../App.css";
import { useEffect, useState } from "react";
// Added missing imports (assuming you are using lucide-react)
import { Play, Plus, ThumbsUp, ChevronDown } from "lucide-react";
import MovieList from "../uiComponents/MovieList.jsx";

const Browser = () => {
  const [pages, setpages] = useState(1);
  const { nowPlayingMovies } = useNowPlayingMoviesContext();
  const { topRated } = useTopRatedMoviesContext();
  const { upcoming } = useUpcomingMoviesContext();

  // const x = 10;
  // function fn() {
  //   const x = 20;
  //   console.log("Hello, World!");
  //   console.log("x:", x);
  // }
  // console.log("x:", x);

  // useEffect(() => {
  //   fn();
  // }, []);
  // console.log("data", nowPlayingMovies);

  return (
    <div className="relative bg-black w-screen h-screen overflow-y-auto overflow-x-hidden [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
      {/* Video Hero Section - Scrolls normally */}
      <section className="w-screen ">
        <iframe
          className=" scale-150 origin-center aspect-video"
          src="https://www.youtube.com/embed/nb_fFj_0rq8?autoplay=1&mute=1&controls=0&showinfo=0&rel=0&loop=1&playlist=nb_fFj_0rq8&modestbranding=1&iv_load_policy=3&disablekb=1&fs=0"
          title="YouTube video player"
        ></iframe>

        <div className="absolute top-0 left-0 h-full z-10   ">
          <section className="w-4/12 flex flex-col px-8 py-4 justify-center h-screen text-white z-10 aspect-video">
            <span className="text-2xl font-bold py-4">
              {nowPlayingMovies?.results?.[0]?.title}
            </span>
            <span className="text-sm leading-relaxed">
              {nowPlayingMovies?.results?.[0]?.overview}
            </span>
            <section className="flex gap-4 py-4">
              <button className="px-6 py-3 rounded-lg bg-white text-black font-semibold hover:bg-gray-200">
                Play
              </button>
              <button className="px-6 py-3 rounded-lg bg-gray-500/70 text-white font-semibold hover:bg-gray-500">
                More Info
              </button>
            </section>
          </section>
        </div>
      </section>

      {/* Movie List - Positioned to overlap bottom of video with negative margin */}

      <div className="relative -mt-32 z-20">
        <MovieList
          title={"Now Playing"}
          movies={nowPlayingMovies?.results}
        ></MovieList>
        <MovieList title={"Top Rated"} movies={topRated?.results}></MovieList>
        <MovieList title={"Upcoming"} movies={upcoming?.results}></MovieList>
      </div>
    </div>
  );
};

export default Browser;
