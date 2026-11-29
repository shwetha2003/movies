import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './Layout';
import Home from './Home';
import MovieDetails from './MovieDetails';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="movie/:imdbID" element={<MovieDetails />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
