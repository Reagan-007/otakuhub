"use client";

import { useEffect, useState } from "react";
import Link from "next/link";


export default function HistoryPage(){

  const [history,setHistory] = useState<any[]>([]);


  useEffect(()=>{

    const saved =
      JSON.parse(
        localStorage.getItem("watchHistory") || "[]"
      );


    setHistory(saved);


  },[]);



  return (

    <main className="bg-black min-h-screen text-white p-8">


      <h1 className="
      text-4xl
      font-bold
      text-purple-500
      mb-10
      ">

        🕒 Watch History

      </h1>



      {
        history.length === 0 ? (

          <p className="text-gray-400 text-xl">
            No watch history yet.
          </p>

        ) : (


          <div className="
          grid
          grid-cols-2
          md:grid-cols-5
          gap-6
          ">


          {
            history.map((anime:any)=>(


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


                  <h2 className="
                  font-bold
                  line-clamp-2
                  ">
                    {anime.title}
                  </h2>


                  <p className="
                  text-gray-400
                  mt-2
                  ">
                    Episode {anime.episode}
                  </p>


                </div>


              </Link>


            ))
          }


          </div>


        )
      }



    </main>

  );

}