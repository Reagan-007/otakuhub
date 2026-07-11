"use client";

import { useRef, useState } from "react";
import AnimeCard from "./AnimeCard";

type AnimeRowProps = {
  title: string;
  animeList: any[];
};


export default function AnimeRow({
  title,
  animeList,
}: AnimeRowProps) {


  const rowRef = useRef<HTMLDivElement>(null);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);



  const updateButtons = () => {

    const row = rowRef.current;

    if (!row) return;


    setCanScrollLeft(row.scrollLeft > 0);


    setCanScrollRight(
      row.scrollLeft + row.clientWidth < row.scrollWidth
    );

  };



  const scrollLeft = () => {

    rowRef.current?.scrollBy({

      left: -900,

      behavior: "smooth",

    });


    setTimeout(updateButtons, 500);

  };



  const scrollRight = () => {

    rowRef.current?.scrollBy({

      left: 900,

      behavior: "smooth",

    });


    setTimeout(updateButtons, 500);

  };



  return (

    <section className="mt-14">


      <div className="flex items-center justify-between mb-5">


        <h2 className="text-3xl font-bold text-purple-500">

          {title}

        </h2>



        <div className="flex gap-3">


          <button

            onClick={scrollLeft}

            disabled={!canScrollLeft}

            className="
              w-10
              h-10
              rounded-full
              bg-zinc-800
              hover:bg-purple-600
              disabled:opacity-30
              transition
            "

          >

            ◀

          </button>



          <button

            onClick={scrollRight}

            disabled={!canScrollRight}

            className="
              w-10
              h-10
              rounded-full
              bg-zinc-800
              hover:bg-purple-600
              disabled:opacity-30
              transition
            "

          >

            ▶

          </button>


        </div>


      </div>





      <div

        ref={rowRef}

        onScroll={updateButtons}

        className="
          flex
          gap-6
          overflow-x-auto
          scroll-smooth
          scrollbar-hide
          snap-x
          pb-4
        "

      >


        {animeList.map((anime:any)=>(


          <div

            key={anime.id}

            className="
              min-w-[220px]
              snap-start
            "

          >

            <AnimeCard anime={anime}/>


          </div>


        ))}


      </div>


    </section>

  );

}