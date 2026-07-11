import Link from "next/link";
import AnimeCard from "@/components/AnimeCard";
import MyListButton from "@/components/MyListButton";


async function getAnime(id: string) {

  const query = `
    query ($id: Int) {

      Media(id: $id, type: ANIME) {

        id

        title {
          romaji
          english
        }

        bannerImage

        coverImage {
          large
        }

        description

        episodes

        status

        averageScore

        seasonYear

        genres

        trailer {
          id
          site
        }


        relations {

          edges {

            node {

              id

              title {
                romaji
                english
              }

              coverImage {
                large
              }

              episodes

              averageScore

              seasonYear

            }

          }

        }



        characters(sort: ROLE, perPage:10){

          edges {

            role

            node {

              name {
                full
              }

              image {
                large
              }

            }

          }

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





export default async function AnimePage({

params,

}:{

params:Promise<{id:string}>

}){


const {id}=await params;


const anime=await getAnime(id);



if(!anime){

return(

<main className="bg-black text-white min-h-screen p-8">

<h1 className="text-3xl font-bold">
Anime not found 😢
</h1>

</main>

)

}



const title =
anime.title.english ||
anime.title.romaji;



return(


<main className="bg-black text-white min-h-screen">



<section

className="relative h-[600px] bg-cover bg-center"

style={{

backgroundImage:
`url(${anime.bannerImage || anime.coverImage.large})`

}}

>


<div className="
absolute inset-0
bg-gradient-to-t
from-black
via-black/60
to-transparent
"/>



<div className="
relative z-10
h-full
flex
items-end
p-10
gap-8
">


<img

src={anime.coverImage.large}

alt={title}

className="
w-64
rounded-xl
shadow-2xl
"

/>



<div className="max-w-3xl">


<h1 className="
text-6xl
font-bold
mb-5
">

{title}

</h1>



<div className="flex flex-wrap gap-3 mb-5">


<span className="
bg-yellow-500
text-black
px-4
py-2
rounded-full
font-bold
">

⭐ {anime.averageScore || "N/A"}

</span>



<span className="
bg-purple-600
px-4
py-2
rounded-full
">

📅 {anime.seasonYear || "Unknown"}

</span>



<span className="
bg-zinc-800
px-4
py-2
rounded-full
">

🎬 {anime.episodes || "?"} Episodes

</span>


</div>




<p className="
text-gray-300
line-clamp-4
mb-6
">

{anime.description?.replace(/<[^>]*>/g,"")
||
"No description available."}

</p>




<div className="flex gap-4 items-center">


<Link

href={`/watch/${anime.id}`}

className="
bg-purple-600
px-7
py-3
rounded-lg
hover:bg-purple-700
"

>

▶ Watch Now

</Link>





<MyListButton

anime={{

id:anime.id,

title:{
english:anime.title.english,
romaji:anime.title.romaji
},

coverImage:{
large:anime.coverImage.large
},

description:anime.description,

episodes:anime.episodes,

averageScore:anime.averageScore,

seasonYear:anime.seasonYear,

genres:anime.genres

}}

/>





{anime.trailer?.id && (

<a

href={`https://youtube.com/watch?v=${anime.trailer.id}`}

target="_blank"

className="
bg-white
text-black
px-7
py-3
rounded-lg
"

>

🎬 Trailer

</a>

)}



</div>


</div>


</div>


</section>







<section className="p-10">


<h2 className="text-3xl font-bold mb-5 text-purple-500">

Genres

</h2>


<div className="flex gap-3 flex-wrap">


{anime.genres.map((genre:string)=>(

<span

key={genre}

className="
bg-zinc-800
px-5
py-2
rounded-full
"

>

{genre}

</span>

))}


</div>


</section>







<section className="px-10">


<h2 className="
text-3xl
font-bold
mb-6
text-purple-500
">

You May Also Like

</h2>



<div className="
grid
grid-cols-2
md:grid-cols-5
gap-6
">


{anime.relations.edges

.filter((item:any)=>item.node.coverImage)

.map((item:any)=>(


<AnimeCard

key={item.node.id}

anime={item.node}

/>


))}


</div>


</section>







<section className="p-10">


<h2 className="
text-3xl
font-bold
mb-6
text-purple-500
">

Characters

</h2>



<div className="
flex
gap-6
overflow-x-auto
pb-5
">


{anime.characters.edges.map((item:any)=>(


<div

key={item.node.name.full}

className="
min-w-[160px]
bg-zinc-900
rounded-xl
overflow-hidden
"

>


<img

src={item.node.image.large}

className="
w-full
h-52
object-cover
"

/>


<div className="p-3">


<p className="font-bold">

{item.node.name.full}

</p>


<p className="text-gray-400 text-sm">

{item.role}

</p>


</div>


</div>


))}


</div>


</section>




</main>


);


}