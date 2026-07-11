import AnimeCard from "@/components/AnimeCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getAnimeByGenre } from "@/lib/anime";
import Link from "next/link";


const genres = [
  "Action",
  "Adventure",
  "Comedy",
  "Drama",
  "Fantasy",
  "Horror",
  "Mystery",
  "Romance",
  "Sci-Fi",
  "Sports",
];


export default async function GenresPage({

  searchParams,

}: {

  searchParams: Promise<{
    genre?: string;
  }>

}) {


  const { genre } = await searchParams;


  const anime = genre
    ? await getAnimeByGenre(genre)
    : [];



  return (

    <main className="bg-black min-h-screen text-white p-8">


      <Navbar />



      <h1 className="text-4xl font-bold text-purple-500 mt-8">
        Browse Genres
      </h1>




      <div className="
        flex
        flex-wrap
        gap-3
        mt-8
      ">


        {genres.map((item)=>(

          <Link

            key={item}

            href={`/genres?genre=${item}`}

            className="
              bg-zinc-800
              px-5
              py-3
              rounded-full
              hover:bg-purple-600
              transition
            "

          >

            {item}

          </Link>


        ))}


      </div>





      {genre && (

        <h2 className="
          text-3xl
          font-bold
          mt-12
          mb-6
        ">

          {genre} Anime

        </h2>

      )}






      <div className="
        grid
        grid-cols-2
        md:grid-cols-5
        gap-6
      ">


        {anime.map((item:any)=>(


          <AnimeCard

            key={item.id}

            anime={item}

          />


        ))}



      </div>





      <Footer />


    </main>

  );

}