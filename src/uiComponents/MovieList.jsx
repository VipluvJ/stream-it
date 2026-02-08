import { useState } from "react";
import { Play, Plus, ThumbsUp, ChevronDown } from "lucide-react";
const MovieList = ({ title, movies }) => {
  return (
    <div>
      {" "}
      <h2 className="text-white text-xl font-bold mb-4">{title}</h2>
      <div className="flex overflow-x-auto gap-2 pb-4 mx-5 rounded-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {movies?.map((movie) => {
          return (
            <div
              key={movie.id}
              className="relative group cursor-pointer transition-all duration-300 ease-in-out flex-shrink-0 w-48"
            >
              <div className="relative overflow-hidden rounded-md">
                <img
                  src={"https://image.tmdb.org/t/p/w500" + movie.poster_path}
                  alt={movie.title}
                  className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MovieList;
