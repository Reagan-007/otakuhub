"use client";

import { useEffect, useState } from "react";
import Link from "next/link";


export default function ContinueWatching() {


  const [history,setHistory] = useState<any[]>([]);



  useEffect(()=>{


    const savedHistory = JSON.parse(

      localStorage.getItem("watchHistory") || "[]"

    );


    setHistory(savedHistory);


  },[]);




  if(history.length === 0){

    return null;

  }





  return (

    <section className="mt-12">


      <h2 className="
        text-3xl
        font-bold
        mb-6
        text-purple-500
      ">

        ▶ Continue Watching

      </h2>




      <div className="
        flex
        gap-6
        overflow-x-auto
        pb-4
      ">



      {history.map((anime:any)=>(


        <Link

          key={anime.id}

          href={`/watch/${anime.id}`}

          className="
          min-w-[220px]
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


            <h3 className="
              font-bold
              truncate
            ">

              {anime.title}

            </h3>



            <p className="
              text-gray-400
              mt-2
            ">

              Episode {anime.episode}

            </p>



            <div className="
              mt-3
              bg-zinc-700
              h-2
              rounded-full
            ">


              <div

                className="
                bg-purple-600
                h-2
                rounded-full
                "

                style={{
                  width:`${
                    (anime.episode / anime.episodes) * 100
                  }%`
                }}

              />


            </div>



          </div>



        </Link>


      ))}



      </div>



    </section>

  );

}