import React from "react";
import { useState, useMemo } from "react";
import Card from "./Card";
import { FaArrowUp } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { RiMovie2Fill } from "react-icons/ri";
import { FaRegTrashCan } from "react-icons/fa6";
// import { FaHeart } from "react-icons/fa";

const MovieApp = () => {
  const handleDelete = (id) => {
    setMovies(movies.filter((movie) => movie.id !== id));
  };
  const [searchItem, setSearchItem] = useState("");

  const [movies, setMovies] = useState([
    {
      id: 1,
      title: "One Of Them Days",
      year: 2023,
      genre: "comedy",
      rating: 8.4,
      poster:
        "https://i.pinimg.com/736x/87/77/d7/8777d7310d5f0830223cd6cb1b1f2bcb.jpg",
    },
    {
      id: 2,
      title: "Archer",
      year: 2019,
      genre: "Thriller",
      rating: 7.6,
      poster:
        "https://i.pinimg.com/736x/8c/d9/f2/8cd9f2bdece7ada794937fd9cd960c6a.jpg",
    },
    {
      id: 3,
      title: "Beauty And The Beast",
      year: 2021,
      genre: "Romance",
      rating: 6.9,
      poster:
        "https://i.pinimg.com/736x/0d/5f/16/0d5f16e60422bdc57c0451d9a586e302.jpg",
    },
    {
      id: 4,
      title: "Wizard Of Oz",
      year: 2021,
      genre: "Thriller",
      rating: 6.9,
      poster:
        "https://i.pinimg.com/1200x/2a/8b/b7/2a8bb7d29796f4628ff8a768dcdd057c.jpg",
    },
    {
      id: 5,
      title: "Alpha",
      year: 2018,
      genre: "Crime",
      rating: 7.1,
      poster:
        "https://i.pinimg.com/736x/d4/8b/52/d48b521b6a3a40f320db8c72a42659ac.jpg",
    },
    {
      id: 6,
      title: "Divorce In The Black 2",
      year: 2024,
      genre: "ARomance",
      rating: 8.0,
      poster:
        "https://i.pinimg.com/1200x/fd/40/10/fd4010bf26eeb34ca87f75a273d32d82.jpg",
    },
    {
      id: 7,
      title: "Dune 3",
      year: 2020,
      genre: "Comedy",
      rating: 6.5,
      poster:
        "https://i.pinimg.com/736x/cc/02/e3/cc02e351dccb005fe40e5b5d50ab2c55.jpg",
    },
    {
      id: 8,
      title: "The Nun",
      year: 2022,
      genre: "Horror",
      rating: 7.8,
      poster:
        "https://i.pinimg.com/736x/92/2a/70/922a70e6a129644df8731ac3840789a9.jpg",
    },
    {
      id: 9,
      title: "Euphoria",
      year: 2017,
      genre: "Drama",
      rating: 8.2,
      poster:
        "https://i.pinimg.com/236x/11/12/4f/11124ff11ab093e523839f74f16b4756.jpg",
    },
    {
      id: 10,
      title: "Cruella",
      year: 2023,
      genre: "Drama",
      rating: 7.4,
      poster:
        "https://i.pinimg.com/736x/8e/24/da/8e24da8bedae56ab45d0a96a69fd863c.jpg",
    },
    {
      id: 11,
      title: "How To L ose A Guy In Ten Days",
      year: 2016,
      genre: "Comedy",
      rating: 6.2,
      poster:
        "https://i.pinimg.com/736x/a6/c3/6c/a6c36c68d5a82664848c1d22d55ab488.jpg",
    },
    {
      id: 12,
      title: "Clueless",
      year: 2025,
      genre: "Drama",
      rating: 7.0,
      poster:
        "https://i.pinimg.com/1200x/b6/40/dd/b640dd84a988b1e510ede6fb5e57787e.jpg",
    },
    {
      id: 13,
      title: "Visions",
      year: 2021,
      genre: "Sci-Fi",
      rating: 8.6,
      poster:
        "https://i.pinimg.com/736x/34/27/62/34276205634212e88901c02608533a72.jpg",
    },
    {
      id: 14,
      title: "The Devil Wears Prada",
      year: 2010,
      genre: "Drama",
      rating: 9.0,
      poster:
        "https://i.pinimg.com/736x/4b/c1/e6/4bc1e633c0138f0b3565cb98050f59a2.jpg",
    },
    {
      id: 15,
      title: "Picanto",
      year: 2026,
      genre: "Comedy",
      rating: 7.6,
      poster:
        "https://i.pinimg.com/736x/86/27/2f/86272f6362119883ac667b24db75ca32.jpg",
    },
    {
      id: 16,
      title: "Wednesday",
      year: 2025,
      genre: "Horror",
      rating: 8.6,
      poster:
        "https://i.pinimg.com/736x/c3/53/bf/c353bf5d3bd401dc2ece22be3397147a.jpg",
    },
  ]);
  const filteredMovies = useMemo(() => {
    return movies.filter((movie) =>
      movie.title.toLowerCase().includes(searchItem.toLowerCase()),
    );
  }, [movies, searchItem]);
  return (
    <div className="bg-black min-h-screen text-white p-10">
      <header className="flex justify-between w-full">
        <h1 className="flex items-center gap-2 text-yellow-600 font-bold text-4xl">
          <RiMovie2Fill />
          <span>Glow's Reels</span>
        </h1>

        <div className="flex gap-4 ">
          <button className="border w-35 rounded-2xl text-center border-yellow-500 hover:bg-gray-900 ">
            Sign Up
          </button>
          <button className="border border-yellow-500 w-35 gap-3  rounded-2xl flex justify-center text-xl hover:bg-gray-900">
            <FaRegHeart className="text-yellow-500 text-center " />
            Favorites
          </button>
        </div>
      </header>

      <marquee className="text-3xl text-yellow-500 animate-pulse font-bold p-4 font-serif">
        Get the best and fun-filled streamed movies for free.......
      </marquee>

      <div className="flex justify-center p-5 text-yellow-500 gap-4">
        <label className="text-xl">Search Here: </label>
        <input
          type="text"
          value={searchItem}
          onChange={(e) => setSearchItem(e.target.value)}
          className="border w-150 rounded-xl border-amber-400 text-center text-white"
        />
      </div>

      <div className="grid grid-cols-4 gap-6 p-6 mt-10 text-center">
        {filteredMovies.map((movie) => (
          <Card key={movie.id} movie={movie} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
};

export default MovieApp;
