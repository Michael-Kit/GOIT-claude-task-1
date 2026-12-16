const API_URL = 'https://api.tvmaze.com';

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

async function request(path, signal) {
  const response = await fetch(`${API_URL}${path}`, { signal });

  if (!response.ok) {
    throw new Error(`TVmaze request failed with status ${response.status}`);
  }

  return response.json();
}

export async function fetchShows(signal) {
  const shows = await request('/shows?page=0', signal);
  return shows.map(toShow);
}

export async function searchShows(query, signal) {
  const results = await request(
    `/search/shows?q=${encodeURIComponent(query)}`,
    signal,
  );
  return results.map((item) => toShow(item.show));
}
