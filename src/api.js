const BASE = 'https://rickandmortyapi.com/api/character';
export const MAX_ID = 826;

export async function fetchPair(id) {
  const res = await fetch(`${BASE}/${id},${id + 1}`);
  if (!res.ok) throw new Error('fetch failed');
  const data = await res.json();
  return Array.isArray(data) ? data : [data];
}

export async function searchCharacters(name, pageUrl) {
  const url = pageUrl || `${BASE}/?name=${encodeURIComponent(name)}`;
  const res = await fetch(url);
  if (!res.ok) return { results: [], next: null };
  const data = await res.json();
  return { results: data.results || [], next: data.info?.next || null };
}
