import Link from "next/link";
import VideoPlayer from "@/components/VideoPlayer";


async function getAnime(id:string){


const query = `

query ($id:Int){

Media(id:$id,type:ANIME){

id

title{

romaji

english

}


coverImage{

large

}


episodes


status


genres


trailer{

id

site

}


}

}

`;



const response = await fetch(

"https://graphql.anilist.co",

{

method:"POST",

headers:{

"Content-Type":"application/json",

},


body:JSON.stringify({

query,

variables:{

id:Number(id)

}

}),


cache:"no-store"

}

);



if(!response.ok){

return null;

}



const data = await response.json();


return data.data?.Media;


}








export default async function WatchPage({

params,

}:{

params:Promise<{id:string}>

}){


const {id}=await params;


const anime=await getAnime(id);



if(!anime){

return(

<main className="min-h-screen bg-black text-white p-8">

<h1 className="text-3xl font-bold">

Anime not found 😢

</h1>

</main>

);

}




const title =
anime.title.english ||
anime.title.romaji;





return(


<main className="min-h-screen bg-black text-white p-8">



<Link

href={`/anime/${anime.id}`}

className="text-purple-400"

>

← Back to Anime Details

</Link>





{/* Anime Header */}



<div className="
mt-6
flex
flex-col
md:flex-row
gap-8
">



<img

src={anime.coverImage.large}

alt={title}

className="
w-64
rounded-xl
"

/>





<div>


<h1 className="
text-5xl
font-bold
">

{title}

</h1>





<p className="
text-yellow-400
mt-4
">

Episodes: {anime.episodes || "Unknown"}

</p>




<p className="mt-2">

Status: {anime.status}

</p>





<div className="
flex
gap-2
mt-4
flex-wrap
">


{anime.genres.map((genre:string)=>(


<span

key={genre}

className="
bg-purple-700
px-3
py-1
rounded-full
text-sm
"

>

{genre}

</span>


))}



</div>




</div>



</div>








{/* VIDEO PLAYER */}



<section className="mt-10">


<h2 className="
text-3xl
font-bold
mb-5
">

Watch {title}

</h2>





<VideoPlayer

title={title}

episodes={anime.episodes || 12}

trailerId={anime.trailer?.id}

animeId={anime.id}

image={anime.coverImage.large}

/>



</section>





</main>


);


}