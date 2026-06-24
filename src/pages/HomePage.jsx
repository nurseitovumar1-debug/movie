import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getMovies, setSearch, setGenre } from "../redux/moviesSlice";
import MovieCard from "../components/MovieCard";
import "../App.css";

function HomePage() {
  const dispatch = useDispatch();

  const movies = useSelector((state) => state.movies.list);
  const loading = useSelector((state) => state.movies.loading);
  const error = useSelector((state) => state.movies.error);
  const search = useSelector((state) => state.movies.search);
  const genre = useSelector((state) => state.movies.genre);

  useEffect(() => {
    dispatch(getMovies());
  }, [dispatch]);

  const allGenres = movies.reduce((acc, movie) => {
    if (!acc.includes(movie.genre)) {
      acc.push(movie.genre);
    }
    return acc;
  }, []);

  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesGenre = genre === "all" || movie.genre === genre;

    return matchesSearch && matchesGenre;
  });

  return (
    <div>
      <h1>Сейчас в прокате</h1>

      <div className="filters">
        <input
          type="text"
          placeholder="Поиск по названию..."
          value={search}
          onChange={(e) => dispatch(setSearch(e.target.value))}
          className="search-input"
        />

        <select
          value={genre}
          onChange={(e) => dispatch(setGenre(e.target.value))}
          className="genre-select"
        >
          <option value="all">Все жанры</option>

          {allGenres.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>

      {loading && <p>Загрузка фильмов...</p>}

      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && filteredMovies.length === 0 && (
        <p>Ничего не найдено</p>
      )}

      <div className="movies-grid">
        {filteredMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default HomePage;