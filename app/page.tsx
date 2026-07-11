export const dynamic = "force-dynamic";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import HeroSlider from "@/components/HeroSlider";
import AnimeRow from "@/components/AnimeRow";
import ContinueWatching from "@/components/ContinueWatching";

import {
  getTopAnime,
  getTopRatedAnime,
  getOngoingAnime,
} from "@/lib/anime";


export default async function Home() {


  const anime = await getTopAnime();

  const topRatedAnime = await getTopRatedAnime();

  const ongoingAnime = await getOngoingAnime();



  return (

    <main className="bg-black min-h-screen text-white">


      <Navbar />



      <div className="px-8">



        {/* Hero Banner */}

        <HeroSlider
          animeList={anime.slice(0, 5)}
        />




        {/* Continue Watching */}

        <ContinueWatching />





        {/* Trending Anime */}

        <AnimeRow

          title="🔥 Trending Anime"

          animeList={anime}

        />





        {/* Top Rated Anime */}

        <AnimeRow

          title="⭐ Top Rated Anime"

          animeList={topRatedAnime}

        />





        {/* Currently Airing */}

        <AnimeRow

          title="📺 Currently Airing"

          animeList={ongoingAnime}

        />



      </div>




      <Footer />


    </main>

  );

}