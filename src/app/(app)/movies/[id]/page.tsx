"use client";

import React from "react";
import { useState, useEffect } from "react";
import { FindMovies } from "@/app/(app)/api/action";
import { MoviesFace } from "@/components/TypesFace";
import { FaStar } from "react-icons/fa";
import {AddList} from "@/app/(app)/api/action"
import img from "@/images/1600.png";
import Image from "next/image";

interface MovieProps {
  params: Promise<{ id: string }>;
}

function page({params}:MovieProps) {
  
  const [movie, setMovie] = useState([]);

  useEffect(() => {
    const data = async () => {
      try {
        const {id} = await params
        const res = await FindMovies();
        const data = res.filter((movies)=>(movies.id === id))
        console.log(data)
        setMovie(data);
      } catch (err) {
        console.error("Error fetching movies:", err);
      }
    };
    data();
  }, []);
  return (
    <div className="container px-4 flex flex-col mx-auto lg:w-[1400px] w-[500px] top-[150px] space-y-10 ">
          <div className="flex flex-col items-center justify-center lg:w-[1200px] w-[400px] gap-4 mb-10 mx-auto text-black rounded-lg h-[600px] shadow-md p-3">
         
                  <div className="flex flex-col mx-auto">
                    <div>
                      <Image width={330} height={300} alt="movie_img" src={img} />
                    </div> 
                    <div className="z-50 flex justify-center items-center space-x-[20px] w-[70px] text-red-800">
                      <p className="">{movie[0]?.rating}</p>
                      <p>
                        <FaStar color="yellow" />
                      </p>
                    </div>
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-black">{movie[0]?.title}</h2>
                  </div>
                  <div className="flex flex-col justify-between items-center w-full">
                    <p>{movie[0]?.year}</p>
                    <p>{movie[0]?.duration}</p>
                  </div>
                  <div>
                    <p>{movie[0]?.synopsis}</p>
                  </div>
                  <div className="flex flex-col justify-between w-full items-center space-y-[20px]">
                    <p className="p-2 rounded-md bg-red-200 text-red-800 font-bold">
                      {movie[0]?.name}
                    </p>
                    <button
                      onClick={() => AddList(movie[0]?.id)}
                      className="p-2 rounded-md bg-red-800 text-white font-bold cursor-pointer"
                    >
                      +List
                    </button>
                    <p>
                      <FaStar color="red" />
                    </p>
                  </div>
          
          </div>
        </div>
  )
}

export default page;
