export const dynamic = "force-dynamic";

import AnimeCard from "@/components/AnimeCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { searchAnime } from "@/lib/anime";


export default async function SearchPage({

  searchParams,

}: {

  searchParams: Promise<{
    q?: string;
  }>

}) {


  const { q } = await searchParams;


  const anime = q
    ? await searchAnime(q)
    : [];




  return (

    <main className="min-h-screen bg-black text-white p-8">


      <Navbar />



      <h1 className="
        text-4xl
        font-bold
        mt-8
        text-purple-500
      ">

        Search Anime

      </h1>





      <form
        action="/search"
        className="
          mt-8
          flex
          flex-wrap
          gap-3
        "
      >


        <input

          name="q"

          defaultValue={q}

          placeholder="Search anime..."

          className="
            px-5
            py-3
            rounded-lg
            bg-white
            text-black
            w-80
          "

        />



        <button

          type="submit"

          className="
            bg-purple-600
            px-6
            py-3
            rounded-lg
            hover:bg-purple-700
          "

        >

          Search

        </button>


      </form>







      {q && (

        <h2 className="text-2xl mt-10">

          Results for:

          <span className="text-purple-400">
            {" "}{q}
          </span>

        </h2>

      )}







      {anime.length > 0 ? (


        <div className="
          grid
          grid-cols-2
          md:grid-cols-5
          gap-6
          mt-8
        ">


          {anime.map((item:any)=>(


            <AnimeCard

              key={item.id}

              anime={item}

            />


          ))}


        </div>


      ) : (


        <p className="
          mt-10
          text-gray-400
          text-lg
        ">

          No anime found.

        </p>


      )}





      <Footer />


    </main>

  );

}