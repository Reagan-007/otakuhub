const ANILIST_URL = "https://graphql.anilist.co";


async function anilistRequest(query: string, variables = {}) {

  try {

    const response = await fetch(
      ANILIST_URL,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          query,
          variables,
        }),

        cache: "no-store",
      }
    );


    if (!response.ok) {

      console.log(
        "AniList Error:",
        response.status
      );

      return null;

    }


    const data = await response.json();


    return data.data;


  } catch (error) {

    console.log(
      "AniList Failed:",
      error
    );

    return null;

  }

}





const MEDIA_FIELDS = `

  id


  title {
    romaji
    english
  }


  coverImage {
    large
  }


  description


  episodes


  status


  genres


  averageScore


  popularity


  seasonYear


  trailer {
    id
    site
  }

`;






export async function searchAnime(query: string) {


  const gql = `

    query ($search: String) {

      Page(perPage: 20) {

        media(
          search: $search
          type: ANIME
          sort: SEARCH_MATCH
        ) {

          ${MEDIA_FIELDS}

        }

      }

    }

  `;


  const data = await anilistRequest(
    gql,
    {
      search: query,
    }
  );


  return data?.Page?.media || [];

}









export async function getTopAnime() {


  const gql = `

    query {

      Page(perPage: 20) {

        media(
          type: ANIME
          sort: POPULARITY_DESC
        ) {

          ${MEDIA_FIELDS}

        }

      }

    }

  `;


  const data = await anilistRequest(gql);


  return data?.Page?.media || [];

}









export async function getTopRatedAnime() {


  const gql = `

    query {

      Page(perPage: 20) {

        media(
          type: ANIME
          sort: SCORE_DESC
        ) {

          ${MEDIA_FIELDS}

        }

      }

    }

  `;


  const data = await anilistRequest(gql);


  return data?.Page?.media || [];

}









export async function getOngoingAnime() {


  const gql = `

    query {

      Page(perPage: 20) {

        media(
          type: ANIME
          status: RELEASING
          sort: TRENDING_DESC
        ) {

          ${MEDIA_FIELDS}

        }

      }

    }

  `;


  const data = await anilistRequest(gql);


  return data?.Page?.media || [];

}









// Get anime by genre

export async function getAnimeByGenre(
  genre: string
) {


  const gql = `

    query ($genre: String) {


      Page(perPage: 20) {


        media(
          type: ANIME
          genre: $genre
          sort: POPULARITY_DESC
        ) {


          ${MEDIA_FIELDS}


        }


      }


    }

  `;



  const data = await anilistRequest(
    gql,
    {
      genre,
    }
  );



  return data?.Page?.media || [];

}