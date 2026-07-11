import AnimeCard from "@/components/AnimeCard";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { getOngoingAnime } from "@/lib/anime";

export default async function OngoingPage() {

  const anime = await getOngoingAnime();

  return (
    <main className="bg-black min-h-screen text-white p-8">

      <Navbar />


      <h1 className="text-4xl font-bold text-purple-500">
        Ongoing Anime 📺
      </h1>


      <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mt-10">

        {anime.slice(0,20).map((item:any, index:number) => (
          <AnimeCard
            key={`${item.mal_id}-${index}`}
            anime={item}
          />
        ))}

      </div>


      <Footer />

    </main>
  );
}