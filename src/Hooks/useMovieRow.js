import { useEffect, useState, useCallback } from "react";
import { API_OPTIONS } from "../utils/constants";

const useMovieRow = (endpoint) => {
  const [pages, setPages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const loadMore = useCallback(async () => {
    if (isLoading || !hasMore) return;
    setIsLoading(true);

    const nextPage = pages.length + 1;

    try {
      const data = await fetch(
        `https://api.themoviedb.org/3/movie/${endpoint}?language=en-US&page=${nextPage}`,
        API_OPTIONS,
      );
      const movies = await data.json();

      if (!movies.results && movies.results.length === 0) {
        setHasMore(false);
      } else {
        setPages((prev) => [...prev, movies.results]);
        if (movies.total_pages && nextPage >= movies.total_pages) {
          setHasMore(false);
        }
      }
    } catch (error) {
      console.log("something went wrong", error);
    } finally {
      setIsLoading(false);
    }
  }, [pages.length, hasMore, endpoint]);

  //initial isLoading

  useEffect(() => {
    if (pages.length === 0) {
      loadMore();
    }
  }, [pages.length, loadMore]);

  return { pages, isLoading, hasMore, loadMore };
};

export default useMovieRow;
