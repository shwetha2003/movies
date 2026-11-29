import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { requestMovies } from './api';

export default function Nav({ setSearch, showHero }) {
  const [input, setInput] = useState('');
  const activeRequest = useRef(null);
  const navigate = useNavigate();

  useEffect(() => () => activeRequest.current?.abort(), []);

  async function handleSearch(event) {
    event.preventDefault();
    const query = input.trim();
    if (!query) return;

    activeRequest.current?.abort();
    const controller = new AbortController();
    activeRequest.current = controller;
    setSearch({ query, movies: [], status: 'loading' });
    try {
      const data = await requestMovies({ s: query }, controller.signal);
      if (!controller.signal.aborted) {
        setSearch({ query, movies: data.Search ?? [], status: 'success' });
      }
    } catch (error) {
      if (!controller.signal.aborted) {
        setSearch({ query, movies: [], status: 'error', message: error.message });
      }
    }
  }

  function browse(event) {
    if (showHero) return;
    event.preventDefault();
    navigate('/', { state: { browse: true } });
  }

  return (
    <header>
      <nav aria-label="Main navigation">
        <Link className="logo" to="/">Movie<span>Finder</span></Link>
        <a href="#/#results" onClick={browse}>Browse movies</a>
      </nav>
      {showHero && (
        <section className="hero" aria-labelledby="hero-title">
          <p className="eyebrow">DISCOVER YOUR NEXT FAVORITE</p>
          <h1 id="hero-title">Find your next movie.</h1>
          <p>Search for movies, series and more.</p>
          <form onSubmit={handleSearch} role="search">
            <input type="search" value={input} onChange={(event) => setInput(event.target.value)}
              aria-label="Movie title" placeholder="Search for a movie..." maxLength={100} required />
            <button type="submit">Search</button>
          </form>
        </section>
      )}
    </header>
  );
}
