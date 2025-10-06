"use client";

import React from "react";
import { useState, useEffect } from "react";
import { FindMovies } from "@/app/(app)/api/action";
import { MoviesFace } from "@/components/TypesFace";
import { FaStar } from "react-icons/fa";
import img from "@/images/1600.png";
import Image from "next/image";
import Link from "next/link"


function page() {
  const [dt, setDt] = useState([]);

  useEffect(() => {
    const data = async () => {
      try {
        const res = await FindMovies();
        const data = res.filter((movies)=>(movies.discover === true))
        console.log(data)
        setDt(data);
      } catch (err) {
        console.error("Error fetching movies:", err);
      }
    };
    data();
  }, []);
  return (
    <div className="container px-4 flex flex-col mx-auto lg:w-[1400px] w-[500px] top-[150px] space-y-10 ">
          <div className="grid lg:grid-cols-3 grid-cols-1 items-center justify-center lg:w-[1200px] w-[400px] gap-4 mb-10 mx-auto">
            {dt.map((movie: MoviesFace, index: number) =>(
                <div
                  key={index}
                  className="p-4 border rounded-lg shadow-2xl space-y-5 w-[350px] flex flex-col justify-between items-start"
                >
                  <Link href={`../movies/${movie.id}`}>
                  <div className="flex flex-col mx-auto">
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
                    <h2 className="text-xl font-bold text-black">{movie?.title}</h2>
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
              ) 
            )}
          </div>
        </div>
  )
}

export default page;
