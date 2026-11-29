export async function requestMovies(parameters, signal) {
  const key = import.meta.env.VITE_OMDB_API_KEY;
  if (!key) throw new Error('Set VITE_OMDB_API_KEY to connect to OMDb.');

  const query = new URLSearchParams({ ...parameters, apikey: key });
  const response = await fetch('https://www.omdbapi.com/?' + query, { signal });
  const data = await response.json();
  if (data.Response === 'False') throw new Error(data.Error || 'No movies found.');
  if (!response.ok) throw new Error('Unable to connect to OMDb.');
  return data;
}
