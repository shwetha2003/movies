import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { Poster } from './MovieCard';
import { requestMovies } from './api';

const fields = [
  ['Released', 'Released'], ['Director', 'Director'], ['Writer', 'Writer'],
  ['Cast', 'Actors'], ['IMDb rating', 'imdbRating'], ['Awards', 'Awards'],
  ['Language', 'Language'], ['Country', 'Country'],
];

export default function MovieDetails() {
  const { imdbID } = useParams();
  const { state } = useLocation();
  const [result, setResult] = useState(null);
  const current = result?.id === imdbID ? result : null;
  const movie = current?.movie;

  useEffect(() => {
    const controller = new AbortController();
    window.scrollTo(0, 0);
    requestMovies({ i: imdbID, plot: 'full' }, controller.signal)
      .then((movie) => {
        if (!controller.signal.aborted) setResult({ id: imdbID, movie });
      })
      .catch((error) => {
        if (!controller.signal.aborted) setResult({ id: imdbID, error: error.message });
      });
    return () => controller.abort();
  }, [imdbID]);

  useEffect(() => {
    document.title = movie ? movie.Title + ' · MovieFinder' : 'MovieFinder';
    return () => { document.title = 'MovieFinder'; };
  }, [movie]);

  return (
    <main className="details">
      <Link className="back" to="/" replace state={state?.fromResults ? { returnTo: imdbID } : null}>
        Back to movies
      </Link>
      {!current && <>
        <p id="status" role="status">Loading movie details…</p>
        <div className="details-grid" aria-hidden="true">
          <div className="skeleton skeleton-poster" />
          <div><div className="skeleton skeleton-line" /><div className="skeleton skeleton-line skeleton-short" /></div>
        </div>
      </>}
      {current?.error && <p role="alert">{current.error}</p>}
      {movie && <article className="details-grid">
        <div className="details-poster"><Poster key={imdbID} movie={movie} /></div>
        <div>
          <p className="eyebrow">{movie.Type}</p>
          <h1>{movie.Title}</h1>
          <p className="metadata">
            {[movie.Year, movie.Rated, movie.Runtime, movie.Genre]
              .filter((value) => value && value !== 'N/A').join(' · ')}
          </p>
          {movie.Plot && movie.Plot !== 'N/A' && <section>
            <h2>Plot</h2>
            <p className="plot">{movie.Plot}</p>
          </section>}
          <dl>
            {fields.filter(([, key]) => movie[key] && movie[key] !== 'N/A').map(([label, key]) => (
              <div key={key}><dt>{label}</dt><dd>{movie[key]}</dd></div>
            ))}
          </dl>
        </div>
      </article>}
    </main>
  );
}
