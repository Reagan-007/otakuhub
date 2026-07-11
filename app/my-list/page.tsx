"use client";

import { useEffect, useState } from "react";
import AnimeCard from "@/components/AnimeCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function MyListPage() {

  const [myList, setMyList] = useState<any[]>([]);


  useEffect(() => {

    const saved =
      JSON.parse(
        localStorage.getItem("myList") || "[]"
      );

    setMyList(saved);

  }, []);



  return (

    <main className="bg-black min-h-screen text-white p-8">

      <Navbar />


      <h1 className="text-4xl font-bold text-purple-500 mt-8">
        ❤️ My List
      </h1>



      {
        myList.length === 0 ? (

          <p className="text-gray-400 mt-10">
            No anime added yet.
          </p>

        ) : (

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mt-10">

            {
              myList.map((anime:any)=>(

                <AnimeCard
                  key={anime.id}
                  anime={anime}
                />

              ))
            }

          </div>

        )
      }



      <Footer />

    </main>

  );

}