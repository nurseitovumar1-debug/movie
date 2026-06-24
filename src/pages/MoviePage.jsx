import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getMovies } from "../redux/moviesSlice";
import { setMovieAndSession } from "../redux/bookingSlice";
import { toggleFavorite } from "../redux/favoritesSlice";
import "../App.css";

function MoviePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const movies = useSelector((state) => state.movies.list);
  const loading = useSelector((state) => state.movies.loading);
  const error = useSelector((state) => state.movies.error);
  const favoriteItems = useSelector(
    (state) => state.favorites.items
  );

  useEffect(() => {
    if (!movies.length) {
      dispatch(getMovies());
    }
  }, [dispatch, movies.length]);

  const movie = movies.find((m) => String(m.id) === String(id));

  const isFavorite = movie
    ? favoriteItems.some((item) => item.movieId === movie.id)
    : false;

  function handleSessionClick(session) {
    if (!movie) return;

    dispatch(
      setMovieAndSession({
        movieId: movie.id,
        movieTitle: movie.title,
        session,
      })
    );

    navigate(`/booking/${movie.id}?session=${session}`);
  }

  function handleFavoriteClick() {
    if (!movie) return;
    dispatch(toggleFavorite(movie));
  }

  if (loading) return <p>Загрузка...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!movie) return <p>Фильм не найден</p>;

  const hours = Math.floor(movie.duration / 60);
  const minutes = movie.duration % 60;

  return (
    <div className="movie-page">
      <button onClick={() => navigate(-1)} className="back-btn">
        ← Назад
      </button>

      <div className="movie-page-content">
        <img
          src={movie.poster}
          alt={movie.title}
          className="movie-page-poster"
        />

        <div className="movie-page-info">
          <h1>
            {movie.title}{" "}
            <button
              onClick={handleFavoriteClick}
              className="favorite-btn-inline"
            >
              {isFavorite ? "❤️" : "🤍"}
            </button>
          </h1>

          <p className="movie-genre">{movie.genre}</p>

          <p className="movie-duration">
            {hours} ч {minutes} мин
          </p>

          <p className="movie-description">
            {movie.description}
          </p>

          <h3>Доступные сеансы</h3>

          <div className="sessions-list">
            {movie.sessions?.map((session) => (
              <button
                key={session}
                onClick={() => handleSessionClick(session)}
                className="session-btn"
              >
                {session}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MoviePage;