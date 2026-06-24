import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { getBookingsHistory } from "../redux/bookingsHistorySlice";

function MyBookingsPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const bookings = useSelector((state) => state.bookingsHistory.bookings) || [];

  useEffect(() => {
    if (bookings.length === 0) {
      dispatch(getBookingsHistory());
    }
  }, [dispatch, bookings.length]);

  if (bookings.length === 0) {
    return (
      <div>
        <h1>Мои билеты</h1>
        <p>У вас еще нет бронирований.</p>
        <button onClick={() => navigate("/")}>На главную</button>
      </div>
    );
  }

  return (
    <div>
      <h1>Мои билеты</h1>

      {bookings.map((booking) => (
        <div className="booking-item" key={booking.id}>
          <h3>{booking.movieTitle}</h3>
          <p>Сеанс: {booking.session}</p>
          <p>Места: {booking.seats.join(", ")}</p>
          <p>Сумма: {booking.totalPrice} сом</p>
          <p>
            {booking.customerName} | {booking.email} | {booking.phone}
          </p>
          <p className="booking-date">{booking.date}</p>
        </div>
      ))}
    </div>
  );
}

export default MyBookingsPage;