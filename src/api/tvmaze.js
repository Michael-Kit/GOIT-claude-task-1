const SHOWS_URL = 'https://api.tvmaze.com/shows?page=0';

function toShow(show) {
  return {
    id: show.id,
    name: show.name,
    poster: show.image?.medium ?? null,
    year: show.premiered?.slice(0, 4) ?? null,
    rating: show.rating?.average ?? null,
    url: show.url,
  };
}

export async function fetchShows(signal) {
  const response = await fetch(SHOWS_URL, { signal });

  if (!response.ok) {
    throw new Error(`TVmaze request failed with status ${response.status}`);
  }

  const shows = await response.json();
  return shows.map(toShow);
}
