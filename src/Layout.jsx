import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Nav from './Nav';

export default function Layout() {
  const location = useLocation();
  const [search, setSearch] = useState({ query: '', movies: [], status: 'idle' });
  const [sort, setSort] = useState('default');

  return (
    <>
      <Nav search={search} setSearch={setSearch} showHero={location.pathname === '/'} />
      <Outlet context={{ search, sort, setSort }} />
      <footer>
        MovieFinder · React Final Project · Movie data from <a href="https://www.omdbapi.com/">OMDb</a>
      </footer>
    </>
  );
}
