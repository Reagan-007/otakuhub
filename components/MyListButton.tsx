"use client";

import { useEffect, useState } from "react";


export default function MyListButton({
  anime,
}: {
  anime:any;
}) {


  const [saved,setSaved] = useState(false);



  useEffect(() => {

    const list =
      JSON.parse(
        localStorage.getItem("myList") || "[]"
      );


    const exists =
      list.some(
        (item:any)=>item.id === anime.id
      );


    setSaved(exists);


  }, [anime.id]);





  const addToList = () => {


    const oldList =
      JSON.parse(
        localStorage.getItem("myList") || "[]"
      );



    const exists =
      oldList.some(
        (item:any)=>item.id === anime.id
      );



    let newList;



    if(exists){


      newList =
        oldList.filter(
          (item:any)=>item.id !== anime.id
        );


      setSaved(false);



    }else{


      newList = [
        ...oldList,
        anime
      ];


      setSaved(true);


    }




    localStorage.setItem(
      "myList",
      JSON.stringify(newList)
    );


  };




  return (

    <button

      onClick={addToList}

      className="
      bg-zinc-800
      px-7
      py-3
      rounded-lg
      hover:bg-purple-600
      transition
      "

    >

      {
        saved
        ? "✓ In My List"
        : "❤️ My List"
      }


    </button>

  );

}