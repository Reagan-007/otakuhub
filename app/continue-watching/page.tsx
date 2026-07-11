"use client";

import { useEffect, useState } from "react";
import AnimeCard from "@/components/AnimeCard";
import Navbar from "@/components/Navbar";


export default function ContinueWatching(){

const [history,setHistory]=useState<any[]>([]);


useEffect(()=>{

const data =
JSON.parse(
localStorage.getItem("watchHistory") || "[]"
);

setHistory(data);

},[]);



return(

<main className="bg-black min-h-screen text-white p-8">

<Navbar />


<h1 className="text-4xl font-bold text-purple-500 mt-8">
▶ Continue Watching
</h1>


<div className="grid grid-cols-2 md:grid-cols-5 gap-6 mt-10">


{
history.length === 0 ? (

<p>No watch history yet.</p>

):

history.map((anime:any)=>(

<AnimeCard
key={anime.id}
anime={anime}
/>

))

}


</div>


</main>

);

}