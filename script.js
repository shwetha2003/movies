// Get your free API key at https://www.omdbapi.com/apikey.aspx
const API_KEY = '48c0faa1';
const form = document.querySelector('#search-form');
const search = document.querySelector('#search');
const sort = document.querySelector('#sort');
const moviesContainer = document.querySelector('#movies');
const loading = document.querySelector('#loading');
const status = document.querySelector('#status');
const heading = document.querySelector('#heading');
let movies = [];

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const query = search.value.trim();
  if (query) fetchMovies(query);
});
sort.addEventListener('change', displayMovies);

async function fetchMovies(query) {
  movies = [];
  moviesContainer.replaceChildren();
  status.textContent = '';
  heading.textContent = `Results for "${query}"`;
  if (API_KEY === 'YOUR_API_KEY') {
    status.textContent = 'Add your OMDb API key in script.js first.';
    return;
  }
  loading.hidden = false;
  form.querySelector('button').disabled = true;
  try {
    const response = await fetch(`https://www.omdbapi.com/?apikey=${encodeURIComponent(API_KEY)}&s=${encodeURIComponent(query)}`);
    if (!response.ok) throw new Error('Unable to connect to OMDb.');
    const data = await response.json();
    if (data.Response === 'False') throw new Error(data.Error || 'No movies found.');
    movies = data.Search;
    displayMovies();
  } catch (error) {
    status.textContent = error.message;
  } finally {
    loading.hidden = true;
    form.querySelector('button').disabled = false;
  }
}

function displayMovies() {
  const sorted = [...movies];
  if (sort.value === 'az') sorted.sort((a,b) => a.Title.localeCompare(b.Title));
  if (sort.value === 'za') sorted.sort((a,b) => b.Title.localeCompare(a.Title));
  if (sort.value === 'new') sorted.sort((a,b) => parseInt(b.Year) - parseInt(a.Year));
  if (sort.value === 'old') sorted.sort((a,b) => parseInt(a.Year) - parseInt(b.Year));
  moviesContainer.replaceChildren();
  sorted.forEach(movie => {
    const card = document.createElement('article');
    card.className = 'movie';
    const placeholder = document.createElement('div');
    placeholder.className = 'placeholder';
    placeholder.textContent = 'No poster available';
    if (movie.Poster && movie.Poster !== 'N/A') {
      const img = document.createElement('img');
      img.src = movie.Poster;
      img.alt = `${movie.Title} poster`;
      img.addEventListener('error', () => img.replaceWith(placeholder));
      card.append(img);
    } else card.append(placeholder);
    const info = document.createElement('div');
    info.className = 'info';
    const title = document.createElement('h3');
    title.textContent = movie.Title;
    const details = document.createElement('p');
    details.textContent = `${movie.Year} · ${movie.Type}`;
    info.append(title, details);
    card.append(info);
    moviesContainer.append(card);
  });
  if (sorted.length) status.textContent = `Showing ${sorted.length} results`;
}
