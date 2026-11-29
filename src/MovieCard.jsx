import { useState } from 'react';
import { Link } from 'react-router-dom';

export function Poster({ movie }) {
  const [failed, setFailed] = useState(false);
  if (failed || !movie.Poster || movie.Poster === 'N/A') {
    return <div className="placeholder">No poster available</div>;
  }

  return <img src={movie.Poster} alt={movie.Title + ' poster'} onError={() => setFailed(true)} />;
}

export default function MovieCard({ movie }) {
  return (
    <article className="movie">
      <Link id={movie.imdbID} to={'/movie/' + movie.imdbID} state={{ fromResults: true }}>
        <Poster movie={movie} />
        <div className="info">
          <h3>{movie.Title}</h3>
          <p>{movie.Year} · {movie.Type}</p>
        </div>
      </Link>
    </article>
  );
}
