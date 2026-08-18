import React from "react";
import { useState } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { FaGalacticSenate } from "react-icons/fa6";
import { FaTrashAlt } from "react-icons/fa";

const Card = ({ movie, onDelete }) => {
  const [liked, setLiked] = useState(false);
  return (
    <>
      <div>
        <div className="h-125 rounded-xl flex flex-col text-center   shadow-2xl hover:shadow-amber-500/75 hover:ring-1 ring-amber-500/50 transition-all duration-300 hover:scale-x-125 p-5 w-65">
          <div>
            <img className="h-80 w-70 object-cover" src={movie.poster} />
          </div>
          <div className="mt-5 text-yellow-500 text-xl font-bold">{movie.title}</div>
          <div>{movie.year}</div>
          <div>{movie.genre}</div>
          <div className="text-yellow-500">{movie.rating}</div>
          <div className="flex justify-between">
            <button onClick={()=>onDelete(movie.id)}><FaTrashAlt /></button>
            <button onClick={() => setLiked(!liked)}>
              {liked ? <FaHeart className="text-red-500" /> : <FaRegHeart />}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Card;
