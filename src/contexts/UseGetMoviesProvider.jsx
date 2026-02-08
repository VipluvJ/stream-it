import { useContext, useState, createContext } from "react";
import { API_OPTIONS } from "../utils/constants";
import { useEffect } from "react";

const NowPlayingMoviesContext = createContext();
const TopRatedMoviesContext = createContext();
const UpcomingMoviesContext = createContext();

const UseGetMoviesProvider = ({ children }) => {
  const [nowPlayingMovies, setNowPlayingMovies] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [upcoming, setUpcoming] = useState([]);

  const getNowPlayingMovies = async () => {
    const data = await fetch(
      "https://api.themoviedb.org/3/movie/now_playing?page=1",
      API_OPTIONS,
    );
    const movies = await data.json();
    setNowPlayingMovies(movies);
    console.log("Movies", movies);
    return movies;
  };

  const getPopularMovies = async () => {
    const data = await fetch(
      "https://api.themoviedb.org/3/movie/popular?language=en-US&page=1",
      API_OPTIONS,
    );
    const movies = await data.json();
    setTopRated(movies);
    console.log("Movies", movies);
    return movies;
  };

  const getTopRatedMovies = async () => {
    const data = await fetch(
      "https://api.themoviedb.org/3/movie/top_rated?language=en-US&page=1",
      API_OPTIONS,
    );
    const movies = await data.json();
    setUpcoming(movies);
    console.log("Movies", movies);
    return movies;
  };
  useEffect(() => {
    if (nowPlayingMovies.length === 0) {
      getNowPlayingMovies();
      getPopularMovies();
      getTopRatedMovies();
    }
  }, []);
  return (
    <NowPlayingMoviesContext.Provider value={{ nowPlayingMovies }}>
      <TopRatedMoviesContext.Provider value={{ topRated }}>
        <UpcomingMoviesContext.Provider value={{ upcoming }}>
          {children}
        </UpcomingMoviesContext.Provider>
      </TopRatedMoviesContext.Provider>
    </NowPlayingMoviesContext.Provider>
  );
};

const useNowPlayingMoviesContext = () => {
  const context = useContext(NowPlayingMoviesContext);
  if (!context) {
    throw new Error(
      "useGetMoviesContext must be used within UseGetMoviesProvider ",
    );
  }
  return context;
};

const useTopRatedMoviesContext = () => {
  const context = useContext(TopRatedMoviesContext);
  if (!context) {
    throw new Error(
      "useGetMoviesContext must be used within UseGetMoviesProvider ",
    );
  }
  return context;
};

const useUpcomingMoviesContext = () => {
  const context = useContext(UpcomingMoviesContext);
  if (!context) {
    throw new Error(
      "useGetMoviesContext must be used within UseGetMoviesProvider ",
    );
  }
  return context;
};

export {
  UseGetMoviesProvider,
  useNowPlayingMoviesContext,
  useTopRatedMoviesContext,
  useUpcomingMoviesContext,
};
