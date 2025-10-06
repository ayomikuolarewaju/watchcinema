"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { FaStar } from "react-icons/fa";
import img from "@/images/1600.png";
import { FindMovies } from "@/app/(app)/api/action";
import { MoviesFace } from "@/components/TypesFace";
import Link from "next/link";

function Movies() {
  const [dt, setDt] = useState([]);
  const [no, setNo] = useState(0);

  useEffect(() => {
    const data = async () => {
      try {
        const res = await FindMovies();
        console.log(res);
        setDt(res);
      } catch (err) {
        console.error("Error fetching movies:", err);
      }
    };
    data();
  }, []);

  let movieList = [
    { id: 0, title: "Action" },
    { id: 1, title: "Comedy" },
    { id: 2, title: "Drama" },
    { id: 3, title: "Horror" },
    { id: 4, title: "Romance" },
    { id: 5, title: "Sci-Fi" },
    { id: 6, title: "Animation" },
    { id: 7, title: "Documentary" },
  ];

  const handclicker = (x: number) => {
    if (x === movieList.length) {
      setNo(x);
    } else {
      setNo(x);
    }
  };

  return (
    <div className="container px-4 flex flex-col mx-auto lg:w-[1400px] w-[500px] top-[150px] space-y-10 ">
      <div className="hidden lg:flex justify-between items-center space-x-[20px] lg:w-[1200px] w-[300px]  font-bold text-red-800 cursor-pointer m-[50px]">
        {movieList.map((m, index) => (
          <div key={index} onClick={() => handclicker(m.id)}>
            {m.id === no ? (
              <h4 className="bg-red-800 text-white p-2  rounded-md text-center w-[120px]">
                {m.title}
              </h4>
            ) : (
              <h4>{m.title}</h4>
            )}
          </div>
        ))}
      </div>
      <div className="text-black font-bold text-4xl mb-7">
        {movieList[no]?.title}
      </div>
      <div className="grid lg:grid-cols-3 grid-cols-1 items-center justify-center lg:w-[1200px] w-[400px] gap-4 mb-10">
        {dt.map((movie: MoviesFace, index: number) =>
          movie.name === movieList[no]?.title ? (
            <div
              key={index}
              className="p-4 border rounded-lg shadow-2xl space-y-5 w-[350px] flex flex-col justify-between items-start"
            >
              <Link href={`../../movies/${movie.id}`}>
                <div className="flex flex-col">
                  <div>
                    <Image width={330} height={300} alt="movie_img" src={img} />
                  </div>
                  <div className="z-50 flex justify-center items-center space-x-[20px] w-[70px] text-red-800">
                    <p className="">{movie.rating}</p>
                    <p>
                      <FaStar color="yellow" />
                    </p>
                  </div>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-black">
                    {movie?.title}
                  </h2>
                </div>
                <div className="flex justify-between items-center w-full">
                  <p>{movie.year}</p>
                  <p>{movie.duration}</p>
                </div>
                <div>
                  <p>{movie.synopsis}</p>
                </div>
                <div className="flex justify-between w-full items-center">
                  <p className="p-2 rounded-md bg-red-200 text-red-800 font-bold">
                    {movie.name}
                  </p>
                  <button
                    onClick={() => alert("added to my list")}
                    className="p-2 rounded-md bg-red-800 text-white font-bold cursor-pointer"
                  >
                    +List
                  </button>
                  <p>
                    <FaStar color="red" />
                  </p>
                </div>
              </Link>
            </div>
          ) : (
            ""
          )
        )}
      </div>
    </div>
  );
}

export default Movies;
