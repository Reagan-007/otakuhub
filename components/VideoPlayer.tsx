"use client";

import { useEffect, useState } from "react";


export default function VideoPlayer({

  title,
  episodes,
  trailerId,
  animeId,
  image,

}:{

  title:string;
  episodes:number;
  trailerId?:string;
  animeId:number;
  image:string;

}){


const [currentEpisode,setCurrentEpisode] = useState(1);



// LOAD SAVED EPISODE

useEffect(()=>{


const history = JSON.parse(
localStorage.getItem("watchHistory") || "[]"
);



const savedAnime = history.find(
(item:any)=>item.id === animeId
);



if(savedAnime){

setCurrentEpisode(savedAnime.episode);

}



},[animeId]);







// SAVE WATCH HISTORY

useEffect(()=>{


const oldHistory = JSON.parse(

localStorage.getItem("watchHistory") || "[]"

);



const watchData = {

id: animeId,

title,

image,

episode: currentEpisode,

episodes,

};



const updatedHistory = [

watchData,

...oldHistory.filter(
(item:any)=>item.id !== animeId
)

];



localStorage.setItem(

"watchHistory",

JSON.stringify(
updatedHistory.slice(0,10)
)

);



},[
currentEpisode,
animeId,
title,
image,
episodes
]);







return(


<div className="grid md:grid-cols-4 gap-6">



{/* VIDEO PLAYER */}


<div className="md:col-span-3">


<div

className="
bg-black
rounded-xl
overflow-hidden
aspect-video
border
border-zinc-800
"


>


{


trailerId ? (


<iframe

src={`https://www.youtube.com/embed/${trailerId}`}

title={title}

className="
w-full
h-full
"

allowFullScreen

/>


)


:


(


<div

className="
h-full
flex
items-center
justify-center
text-center
"


>


<div>


<div className="text-6xl">

▶

</div>


<h2 className="text-xl mt-4">

{title}

</h2>


<p className="text-gray-400">

Episode {currentEpisode}

</p>


</div>


</div>


)


}


</div>







{/* NEXT PREVIOUS */}


<div

className="
mt-4
bg-zinc-900
p-4
rounded-xl
flex
gap-4
"


>


<button

onClick={()=>setCurrentEpisode(

Math.max(
1,
currentEpisode-1
)

)}

className="
bg-zinc-700
px-5
py-2
rounded-lg
"

>

⬅ Previous

</button>





<button

onClick={()=>setCurrentEpisode(

Math.min(
episodes,
currentEpisode+1
)

)}

className="
bg-purple-600
px-5
py-2
rounded-lg
"

>

Next ➡

</button>



</div>



</div>









{/* EPISODE LIST */}


<div

className="
bg-zinc-900
rounded-xl
p-4
"


>


<h2 className="
text-xl
font-bold
mb-4
">

Episodes

</h2>




<div

className="
max-h-[450px]
overflow-y-auto
space-y-2
"


>


{

Array.from({

length:episodes || 12

}).map((_,index)=>(


<button


key={index}


onClick={()=>setCurrentEpisode(index+1)}



className={`

w-full
text-left
px-4
py-3
rounded-lg


${
currentEpisode === index+1

?

"bg-purple-600"

:

"bg-zinc-800 hover:bg-purple-700"

}

`}


>

Episode {index+1}

</button>


))


}



</div>


</div>





</div>


);


}