"use client";

import Link from "next/link";
import { useState } from "react";


export default function Navbar() {

  const [menuOpen,setMenuOpen] = useState(false);


  const closeMenu = () => {
    setMenuOpen(false);
  };


  return (

    <nav
      className="
      sticky
      top-0
      z-50
      bg-black/80
      backdrop-blur-xl
      border-b
      border-zinc-800
      px-6
      py-4
      "
    >


      <div
        className="
        max-w-7xl
        mx-auto
        flex
        items-center
        justify-between
        "
      >



        {/* Logo */}

        <Link
          href="/"
          className="
          text-3xl
          font-extrabold
          text-purple-500
          tracking-wide
          "
        >

          OtakuHub

        </Link>







        {/* Desktop Menu */}

        <div
          className="
          hidden
          md:flex
          items-center
          gap-6
          font-medium
          "
        >



          <Link
            href="/"
            className="hover:text-purple-400 transition"
          >
            Home
          </Link>



          <Link
            href="/search?q="
            className="hover:text-purple-400 transition"
          >
            Anime
          </Link>





          <Link
            href="/my-list"
            className="hover:text-purple-400 transition"
          >
            ❤️ My List
          </Link>




          <Link
            href="/continue-watching"
            className="hover:text-purple-400 transition"
          >
            ▶ Continue Watching
          </Link>




          <Link
            href="/history"
            className="hover:text-purple-400 transition"
          >
            🕒 History
          </Link>





          {/* Categories */}

          <div className="relative group">


            <button
              className="
              hover:text-purple-400
              transition
              "
            >

              Categories ▾

            </button>




            <div
              className="
              absolute
              hidden
              group-hover:block
              bg-zinc-900
              border
              border-zinc-800
              rounded-xl
              mt-3
              p-4
              w-52
              shadow-xl
              "
            >


              <Link
                href="/genres?genre=Action"
                className="block py-2 hover:text-purple-400"
              >
                🔥 Action
              </Link>



              <Link
                href="/genres?genre=Adventure"
                className="block py-2 hover:text-purple-400"
              >
                🌎 Adventure
              </Link>



              <Link
                href="/genres?genre=Comedy"
                className="block py-2 hover:text-purple-400"
              >
                😂 Comedy
              </Link>



              <Link
                href="/genres?genre=Fantasy"
                className="block py-2 hover:text-purple-400"
              >
                ✨ Fantasy
              </Link>



              <Link
                href="/genres?genre=Romance"
                className="block py-2 hover:text-purple-400"
              >
                ❤️ Romance
              </Link>


            </div>


          </div>





          <Link
            href="/search?q=Trending"
            className="hover:text-purple-400 transition"
          >
            🔥 Trending
          </Link>





          <Link
            href="/search?q=Top"
            className="hover:text-purple-400 transition"
          >
            ⭐ Top Rated
          </Link>



        </div>









        {/* Search */}

        <form
          action="/search"
          className="
          hidden
          md:flex
          "
        >

          <input

            name="q"

            placeholder="Search anime..."

            className="
            bg-zinc-900
            border
            border-zinc-700
            rounded-full
            px-5
            py-2
            w-72
            outline-none
            focus:border-purple-500
            "

          />

        </form>









        {/* Mobile Button */}

        <button

          onClick={()=>setMenuOpen(!menuOpen)}

          className="
          md:hidden
          text-3xl
          "

        >

          {menuOpen ? "✕" : "☰"}

        </button>


      </div>










      {/* Mobile Menu */}

      {menuOpen && (

        <div
          className="
          md:hidden
          mt-5
          bg-zinc-900
          rounded-xl
          p-5
          space-y-4
          "
        >


          <Link href="/" onClick={closeMenu}>
            Home
          </Link>



          <Link href="/search?q=" onClick={closeMenu}>
            Anime
          </Link>




          <Link href="/my-list" onClick={closeMenu}>
            ❤️ My List
          </Link>




          <Link href="/continue-watching" onClick={closeMenu}>
            ▶ Continue Watching
          </Link>




          <Link href="/history" onClick={closeMenu}>
            🕒 History
          </Link>




          <Link href="/genres" onClick={closeMenu}>
            Genres
          </Link>




          <Link href="/genres?genre=Action" onClick={closeMenu}>
            🔥 Action
          </Link>




          <Link href="/genres?genre=Fantasy" onClick={closeMenu}>
            ✨ Fantasy
          </Link>





          <form action="/search">

            <input

              name="q"

              placeholder="Search anime..."

              className="
              w-full
              bg-black
              rounded-lg
              px-4
              py-3
              "

            />

          </form>



        </div>

      )}



    </nav>

  );

}