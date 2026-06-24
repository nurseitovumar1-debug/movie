import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { getMovies } from "../redux/moviesSlice";
import MovieCard from "../components/MovieCard";

function FavoritesPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const movies = useSelector((state) => state.movies.list);
  const favoriteItems = useSelector((state) => state.favorites.items);

  useEffect(() => {
    if (movies.length === 0) {
      dispatch(getMovies());
    }
  }, [dispatch, movies.length]);

  const favoriteMovies = movies.filter((movie) =>
    favoriteItems.some((item) => item.movieId === movie.id)
  );

  return (
    <div>
      <h1>Избранное</h1>

      {favoriteMovies.length === 0 && (
        <div>
          <p>Вы пока ничего не добавили в избранное.</p>

          <button
            onClick={() => navigate("/")}
            style={{
              backgroundColor: "#df0909",
              color: "#fff",
              height: "40px",
              width: "120px",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            На главную
          </button>
        </div>
      )}

      <div className="movies-grid">
        {favoriteMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default FavoritesPage;