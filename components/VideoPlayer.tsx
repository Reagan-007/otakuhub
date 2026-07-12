"use client";

import { useEffect, useState } from "react";
import { videos } from "@/lib/videos";


export default function VideoPlayer({

 animeId,
 title,
 image

}:{

 animeId:number;
 title:string;
 image:string;

}){


const animeVideos:any = videos[animeId as keyof typeof videos];


const [episode,setEpisode] = useState(1);


const currentVideo =
animeVideos?.episodes.find(
(item:any)=>item.episode === episode
);





// LOAD HISTORY

useEffect(()=>{


const history =
JSON.parse(
localStorage.getItem("watchHistory") || "[]"
);



const saved =
history.find(
(item:any)=>item.id === animeId
);



if(saved){

setEpisode(saved.episode);

}


},[animeId]);







// SAVE HISTORY

useEffect(()=>{


if(!animeVideos) return;



const history =
JSON.parse(
localStorage.getItem("watchHistory") || "[]"
);



const data = {

id:animeId,

title,

image,

episode

};



const updated = [

data,

...history.filter(
(item:any)=>item.id !== animeId
)

];



localStorage.setItem(

"watchHistory",

JSON.stringify(
updated.slice(0,10)
)

);



},[
episode,
animeId,
title,
image
]);








if(!animeVideos){


return (

<div className="bg-zinc-900 p-10 rounded-xl">

<h2 className="text-xl">

No video available yet

</h2>


</div>

);


}






return(


<div className="
grid
md:grid-cols-4
gap-6
">



{/* VIDEO */}


<div className="
md:col-span-3
">


<video

key={currentVideo.url}

controls

autoPlay

className="
w-full
rounded-xl
bg-black
aspect-video
"

>


<source

src={currentVideo.url}

type="video/mp4"

/>


</video>




<h2 className="
text-2xl
font-bold
mt-4
">

{title}

</h2>


<p className="text-gray-400">

Episode {episode}

</p>



</div>








{/* EPISODES */}


<div className="
bg-zinc-900
p-5
rounded-xl
">


<h2 className="
text-xl
font-bold
mb-4
">

Episodes

</h2>



<div className="space-y-3">


{

animeVideos.episodes.map((item:any)=>(


<button

key={item.episode}

onClick={()=>setEpisode(item.episode)}

className={`

w-full
p-3
rounded-lg
text-left

${
episode === item.episode

?

"bg-purple-600"

:

"bg-zinc-800"

}

`}

>


Episode {item.episode}


</button>


))


}



</div>


</div>




</div>


);


}