"use client";

import { useEffect, useState } from "react";
import Link from "next/link";


export default function HeroSlider({
  animeList,
}: {
  animeList: any[];
}) {

  const [current, setCurrent] = useState(0);



  useEffect(() => {

    const timer = setInterval(() => {

      setCurrent((prev) =>
        (prev + 1) % animeList.length
      );

    }, 6000);


    return () => clearInterval(timer);

  }, [animeList.length]);



  if (!animeList.length) {
    return null;
  }



  const anime = animeList[current];

  const title =
    anime.title.english ||
    anime.title.romaji;



  return (

    <section
      className="relative mt-8 h-[500px] rounded-2xl overflow-hidden"
      style={{
        backgroundImage:
          `url(${anime.coverImage.large})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >


      {/* Overlay */}

      <div className="absolute inset-0 bg-black/70"></div>




      <div className="relative z-10 h-full flex flex-col justify-end p-10 max-w-3xl">


        <h1 className="text-5xl font-bold">
          {title}
        </h1>


        <p className="text-gray-300 mt-4 line-clamp-3">
          {anime.description
            ? anime.description.replace(/<[^>]*>/g, "")
            : "No description available."
          }
        </p>




        <div className="flex gap-4 mt-6">


          <Link
            href={`/anime/${anime.id}`}
            className="bg-purple-600 px-6 py-3 rounded-lg hover:bg-purple-700"
          >
            More Info
          </Link>



          <Link
            href={`/watch/${anime.id}`}
            className="bg-white text-black px-6 py-3 rounded-lg"
          >
            ▶ Watch
          </Link>


        </div>



      </div>





      {/* Controls */}

      <button
        onClick={() =>
          setCurrent(
            (current - 1 + animeList.length)
            %
            animeList.length
          )
        }
        className="absolute left-5 top-1/2 bg-black/60 px-4 py-3 rounded-full text-2xl"
      >
        ‹
      </button>



      <button
        onClick={() =>
          setCurrent(
            (current + 1)
            %
            animeList.length
          )
        }
        className="absolute right-5 top-1/2 bg-black/60 px-4 py-3 rounded-full text-2xl"
      >
        ›
      </button>



    </section>

  );

}