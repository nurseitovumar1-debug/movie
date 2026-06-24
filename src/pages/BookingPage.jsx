import { useEffect, useState } from "react";
import { useParams, useSearchParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getMovies } from "../redux/moviesSlice";
import { selectSeat } from "../redux/bookingSlice";
import { getSeatsForSession, TICKET_PRICE, ROWS_COUNT } from "../data/seats";
import "../App.css";

function BookingPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const session = searchParams.get("session");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const movies = useSelector((state) => state.movies.list);
  const selectedSeats = useSelector((state) => state.booking.selectedSeats);

  const [seats, setSeats] = useState([]);

  useEffect(() => {
    if (movies.length === 0) {
      dispatch(getMovies());
    }
  }, [dispatch, movies.length]);

  const movie = movies.find((m) => m.id === id);

  useEffect(() => {
    async function loadSeats() {
      if (movie && session) {
        const generatedSeats = await getSeatsForSession(movie.id, session);
        setSeats(generatedSeats);
      }
    }

    loadSeats();
  }, [movie, session]);

  function handleSeatClick(seat) {
    if (seat.taken) return;
    dispatch(selectSeat(seat.id));
  }

  function handleCheckoutClick() {
    navigate("/checkout");
  }

  if (!movie) {
    return <p>Загрузка...</p>;
  }

  const ticketsCount = selectedSeats.length;
  const totalPrice = ticketsCount * TICKET_PRICE;

  const rows = [];
  for (let r = 1; r <= ROWS_COUNT; r++) {
    rows.push(seats.filter((s) => s.row === r));
  }

  return (
    <div className="booking-page">
      <h1>{movie.title}</h1>
      <p>Сеанс: {session}</p>

      <div className="booking-content">
        <div className="seats-area">
          <div className="screen">ЭКРАН</div>

          {rows.map((rowSeats, index) => (
            <div className="seat-row" key={index}>
              <span className="row-number">{index + 1}</span>

              {rowSeats.map((seat) => {
                const isSelected = selectedSeats.includes(seat.id);

                let seatClass = "seat";
                if (seat.taken) seatClass += " seat-taken";
                else if (isSelected) seatClass += " seat-selected";
                else seatClass += " seat-free";

                return (
                  <div
                    key={seat.id}
                    className={seatClass}
                    onClick={() => handleSeatClick(seat)}
                  >
                    {seat.number}
                  </div>
                );
              })}
            </div>
          ))}

          <div className="seat-legend">
            <div>
              <span className="seat seat-free legend-box"></span> свободно
            </div>
            <div>
              <span className="seat seat-selected legend-box"></span> выбрано
            </div>
            <div>
              <span className="seat seat-taken legend-box"></span> занято
            </div>
          </div>
        </div>

        <div className="order-summary">
          <h3>Ваш заказ</h3>

          <p>Выбранные места:</p>

          {selectedSeats.length === 0 ? (
            <p className="no-seats-text">Пока ничего не выбрано</p>
          ) : (
            <ul>
              {selectedSeats.map((seatId) => (
                <li key={seatId}>Место {seatId}</li>
              ))}
            </ul>
          )}

          <p>Количество билетов: {ticketsCount}</p>
          <p>Цена за билет: {TICKET_PRICE} сом</p>
          <h3>Итого: {totalPrice} сом</h3>

          <button
            className="checkout-btn"
            disabled={ticketsCount === 0}
            onClick={handleCheckoutClick}
          >
            Перейти к оформлению
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookingPage;