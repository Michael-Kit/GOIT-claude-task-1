const API_URL = 'https://api.tvmaze.com';

// Marks paragraph breaks; a private-use character, so \s in the whitespace cleanup does not match it.
const BREAK = '';

// The summary comes as HTML. DOMParser does not run scripts, so it is safe to read its text.
// Returns the paragraphs as plain strings: <p> and <br> start a new paragraph.
function htmlToParagraphs(html) {
  if (!html) return [];
  const body = new DOMParser().parseFromString(html, 'text/html').body;
  body.querySelectorAll('br').forEach((br) => br.replaceWith(BREAK));
  body.querySelectorAll('p, div, li').forEach((block) => block.append(BREAK));
  return body.textContent
    .replace(/\s+/g, ' ')
    .split(BREAK)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function toShow(show) {
  const channel = show.network ?? show.webChannel;

  return {
    id: show.id,
    name: show.name,
    poster: show.image?.medium ?? null,
    year: show.premiered?.slice(0, 4) ?? null,
    rating: show.rating?.average ?? null,
    url: show.url,
    type: show.type || null,
    language: show.language || null,
    genres: show.genres ?? [],
    status: show.status || null,
    runtime: show.runtime ?? show.averageRuntime ?? null,
    premiered: show.premiered || null,
    ended: show.ended || null,
    officialSite: show.officialSite || null,
    scheduleDays: show.schedule?.days ?? [],
    scheduleTime: show.schedule?.time || null,
    network: channel?.name || null,
    country: channel?.country?.name || null,
    summary: htmlToParagraphs(show.summary),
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
