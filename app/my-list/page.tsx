"use client";

import { useEffect, useState } from "react";
import AnimeCard from "@/components/AnimeCard";
import Link from "next/link";


export default function MyListPage() {


  const [myList,setMyList] = useState<any[]>([]);



  useEffect(()=>{

    const saved =
      JSON.parse(
        localStorage.getItem("myList") || "[]"
      );


    setMyList(saved);


  },[]);





  const removeAnime = (id:number)=>{


    const updated =
      myList.filter(
        (anime)=>anime.id !== id
      );


    setMyList(updated);


    localStorage.setItem(
      "myList",
      JSON.stringify(updated)
    );


  };






  return (

    <main className="
    min-h-screen
    bg-black
    text-white
    p-8
    ">



      <Link
        href="/"
        className="text-purple-400"
      >
        ← Home
      </Link>



      <h1 className="
      text-4xl
      font-bold
      mt-8
      mb-8
      ">
        ❤️ My List
      </h1>





      {
        myList.length === 0 ? (

          <p className="text-gray-400">
            No anime saved yet.
          </p>

        ) : (


          <div className="
          grid
          grid-cols-2
          md:grid-cols-5
          gap-6
          ">


          {
            myList.map((anime:any)=>(


              <div key={anime.id}>


                <AnimeCard
                  anime={anime}
                />



                <button

                onClick={()=>removeAnime(anime.id)}

                className="
                mt-3
                w-full
                bg-red-600
                py-2
                rounded-lg
                hover:bg-red-700
                "

                >

                  Remove

                </button>



              </div>


            ))
          }



          </div>


        )
      }



    </main>

  );

}