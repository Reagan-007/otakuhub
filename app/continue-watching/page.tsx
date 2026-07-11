"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function ContinueWatching() {

  const [history, setHistory] = useState<any[]>([]);
  const [loaded, setLoaded] = useState(false);


  useEffect(() => {

    const savedHistory = JSON.parse(
      localStorage.getItem("watchHistory") || "[]"
    );


    setHistory(savedHistory);

    setLoaded(true);


  }, []);



  if(!loaded){

    return (

      <main className="bg-black min-h-screen text-white">

        <Navbar />

        <div className="p-8 text-xl">
          Loading...
        </div>

      </main>

    );

  }



  return (

    <main className="bg-black min-h-screen text-white p-8">

      <Navbar />


      <h1 className="text-4xl font-bold text-purple-500 mt-8">
        ▶ Continue Watching
      </h1>



      {
        history.length === 0 ? (

          <p className="mt-10 text-gray-400 text-lg">
            No watch history yet.
          </p>


        ) : (


          <div className="
          grid
          grid-cols-2
          md:grid-cols-5
          gap-6
          mt-10
          ">


          {history.map((anime:any)=>(


            <Link
              key={anime.id}
              href={`/watch/${anime.id}`}
              className="
              bg-zinc-900
              rounded-xl
              overflow-hidden
              hover:scale-105
              transition
              "
            >


              <img

                src={anime.image}

                alt={anime.title}

                className="
                w-full
                h-72
                object-cover
                "

              />


              <div className="p-4">


                <h2 className="font-bold">

                  {anime.title}

                </h2>


                <p className="text-gray-400 mt-2">

                  Episode {anime.episode}

                </p>


              </div>


            </Link>


          ))}


          </div>


        )

      }



    </main>

  );

}