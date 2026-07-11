import AnimeCard from "./AnimeCard";


export default function RelatedAnime({
  animeList,
}:{
  animeList:any[]
}){


  return(

    <section className="mt-12">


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


        {animeList.map((anime:any)=>(

          <AnimeCard

            key={anime.id}

            anime={anime}

          />

        ))}


      </div>


    </section>

  );

}