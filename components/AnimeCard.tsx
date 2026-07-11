import Link from "next/link";

type AnimeProps = {
  anime: {
    id: number;

    title: {
      romaji: string;
      english?: string | null;
    };

    coverImage: {
      large: string;
    };

    episodes?: number | null;
    status?: string;
    genres?: string[];
    averageScore?: number | null;
    seasonYear?: number | null;
  };
};

export default function AnimeCard({ anime }: AnimeProps) {
  const title =
    anime.title.english ||
    anime.title.romaji;

  return (
    <Link href={`/anime/${anime.id}`}>

      <div className="group bg-zinc-900 rounded-xl overflow-hidden shadow-lg hover:shadow-purple-700/30 hover:scale-105 transition-all duration-300">

        <div className="relative">

          <img
            src={anime.coverImage.large}
            alt={title}
            className="w-full h-72 object-cover"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90"></div>

          {/* Score */}
          <div className="absolute top-3 right-3 bg-yellow-500 text-black text-sm font-bold px-2 py-1 rounded-lg">
            ⭐ {anime.averageScore ?? "N/A"}
          </div>

          {/* Status */}
          <div className="absolute top-3 left-3 bg-purple-600 text-white text-xs px-2 py-1 rounded-lg">
            {anime.status ?? "Unknown"}
          </div>

        </div>

        <div className="p-4">

          <h3 className="font-bold text-lg truncate group-hover:text-purple-400 transition">
            {title}
          </h3>

          <div className="flex justify-between text-sm text-gray-400 mt-2">

            <span>
              📺 {anime.episodes ?? "?"} Episodes
            </span>

            <span>
              📅 {anime.seasonYear ?? "N/A"}
            </span>

          </div>

          <div className="flex flex-wrap gap-2 mt-4">

            {anime.genres?.slice(0, 2).map((genre) => (
              <span
                key={genre}
                className="bg-zinc-800 text-purple-300 px-2 py-1 rounded-full text-xs"
              >
                {genre}
              </span>
            ))}

          </div>

        </div>

      </div>

    </Link>
  );
}