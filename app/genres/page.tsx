import AnimeCard from "@/components/AnimeCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getAnimeByGenre } from "@/lib/anime";


export default async function GenresPage({

searchParams,

}:{
searchParams:Promise<{
genre?:string
}>
}){


const {genre}=await searchParams;


const anime = genre
? await getAnimeByGenre(genre)
: [];



return(

<main className="bg-black min-h-screen text-white p-8">

<Navbar />


<h1 className="text-4xl font-bold text-purple-500 mt-8">

{genre || "Genres"}

</h1>


<div className="grid grid-cols-2 md:grid-cols-5 gap-6 mt-10">


{anime.map((item:any)=>(


<AnimeCard

key={item.id}

anime={item}

/>


))}


</div>


<Footer />

</main>


)

}