"use client";

import { useEffect, useState } from "react";


export default function FavoriteButton({
  anime,
}: {
  anime: any;
}) {


  const [saved, setSaved] = useState(false);



  useEffect(() => {

    const favorites =
      JSON.parse(
        localStorage.getItem("favorites") || "[]"
      );


    const exists = favorites.some(
      (item:any) => item.id === anime.id
    );


    setSaved(exists);


  }, [anime.id]);





  const toggleFavorite = () => {


    let favorites =
      JSON.parse(
        localStorage.getItem("favorites") || "[]"
      );



    if(saved){


      favorites =
        favorites.filter(
          (item:any)=> item.id !== anime.id
        );


      setSaved(false);


    }else{


      favorites.push({

        id: anime.id,

        title: anime.title,

        coverImage: anime.coverImage,

        episodes: anime.episodes,

        averageScore: anime.averageScore,

      });


      setSaved(true);


    }



    localStorage.setItem(
      "favorites",
      JSON.stringify(favorites)
    );


  };





  return (

    <button

      onClick={toggleFavorite}

      className="
        bg-zinc-800
        px-6
        py-3
        rounded-lg
        hover:bg-purple-600
        transition
      "

    >

      {saved ? "❤️ My List" : "➕ Add to My List"}

    </button>

  );

}