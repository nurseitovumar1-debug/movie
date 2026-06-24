import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toggleFavorite } from "../redux/favoritesSlice";
import "./MovieCard.css";

function MovieCard({ movie }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const favoriteItems = useSelector(
    (state) => state.favorites.items
  );

  const isFavorite = favoriteItems.some(
    (item) => item.movieId === movie.id
  );

  function handleDetailsClick() {
    navigate("/movie/" + movie.id);
  }

  function handleFavoriteClick() {
    dispatch(toggleFavorite(movie));
  }

  const hours = Math.floor(movie.duration / 60);
  const minutes = movie.duration % 60;

  return (
    <div className="movie-card">
      <button
        className="favorite-btn"
        onClick={handleFavoriteClick}
      >
        {isFavorite ? "❤️" : "🤍"}
      </button>

      <img
        src={movie.poster}
        alt={movie.title}
        className="movie-poster"
      />

      <div className="movie-card-info">
        <h3>{movie.title}</h3>

        <p className="movie-genre">{movie.genre}</p>

        <p className="movie-duration">
          {hours} ч {minutes} мин
        </p>

        <button
          className="details-btn"
          onClick={handleDetailsClick}
        >
          Подробнее
        </button>
      </div>
    </div>
  );
}

export default MovieCard;