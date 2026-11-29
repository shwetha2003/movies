import { useEffect } from 'react';
import { useLocation, useOutletContext } from 'react-router-dom';
import MovieCard from './MovieCard';

const comparators = {
  az: (a, b) => a.Title.localeCompare(b.Title),
  za: (a, b) => b.Title.localeCompare(a.Title),
  new: (a, b) => (parseInt(b.Year, 10) || 0) - (parseInt(a.Year, 10) || 0),
  old: (a, b) => (parseInt(a.Year, 10) || Infinity) - (parseInt(b.Year, 10) || Infinity),
};

export default function Home() {
  const { search, sort, setSort } = useOutletContext();
  const location = useLocation();
  const { query, status, message } = search;
  const movies = comparators[sort] ? [...search.movies].sort(comparators[sort]) : search.movies;
  const loading = status === 'loading';

  useEffect(() => {
    const previousCard = location.state?.returnTo;
    if (previousCard) document.getElementById(previousCard)?.focus();
    if (location.state?.browse || location.hash === '#results') {
      document.getElementById('results')?.scrollIntoView();
    }
  }, [location]);

  const statusText = {
    idle: 'Search for a movie to get started.',
    loading: 'Loading movies…',
    error: message,
    success: movies.length ? 'Showing ' + movies.length + ' results' : 'No movies found.',
  }[status];

  return (
    <main id="results" className="results">
      <div className="toolbar">
        <h2>{query ? 'Results for “' + query + '”' : 'Search results'}</h2>
        <label>Sort by
          <select value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="default">Relevance</option>
            <option value="az">Alphabetical A–Z</option>
            <option value="za">Alphabetical Z–A</option>
            <option value="new">Newest to oldest</option>
            <option value="old">Oldest to newest</option>
          </select>
        </label>
      </div>
      <p id="status" role="status">{statusText}</p>
      <div className="movies" aria-busy={loading}>
        {loading
          ? Array.from({ length: 10 }, (_, index) => (
            <div className="movie" aria-hidden="true" key={index}>
              <div className="skeleton skeleton-poster" />
              <div className="info">
                <div className="skeleton skeleton-line" />
                <div className="skeleton skeleton-line skeleton-short" />
              </div>
            </div>
          ))
          : movies.map((movie) => <MovieCard key={movie.imdbID} movie={movie} />)}
      </div>
    </main>
  );
}
