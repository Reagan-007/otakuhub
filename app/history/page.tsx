"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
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





return(

<main className="bg-black min-h-screen text-white p-8">


<Navbar />



<h1 className="
text-4xl
font-bold
text-purple-500
mt-8
">

🕒 Watch History

</h1>





{
history.length === 0 ?


<p className="
text-gray-400
mt-10
">

No watch history yet.

</p>


:


<div className="
grid
grid-cols-2
md:grid-cols-5
gap-6
mt-10
">


{

history.map((anime:any)=>(


<Link

href={`/watch/${anime.id}`}

key={anime.id}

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


<p className="text-gray-400">

Episode {anime.episode}

</p>


</div>


</Link>


))


}



</div>


}




<Footer />


</main>


);


}