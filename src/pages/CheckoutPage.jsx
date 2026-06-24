import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { resetBooking } from "../redux/bookingSlice";
import { addBookingToHistory } from "../redux/bookingsHistorySlice";
import { TICKET_PRICE } from "../data/seats";

function CheckoutPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const booking = useSelector((state) => state.booking);
  const selectedSeats = booking.selectedSeats;

  const ticketsCount = selectedSeats.length;
  const totalPrice = ticketsCount * TICKET_PRICE;

  const [bookingSuccess, setBookingSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  function onSubmit(formData) {
    dispatch(
      addBookingToHistory({
        id: Date.now(),
        movieTitle: booking.movieTitle,
        session: booking.session,
        seats: selectedSeats,
        totalPrice,
        customerName: formData.firstName + " " + formData.lastName,
        email: formData.email,
        phone: formData.phone,
        date: new Date().toLocaleString(),
      })
    );

    dispatch(resetBooking());
    setBookingSuccess(true);
  }

  if (ticketsCount === 0 && !bookingSuccess) {
    return (
      <div className="checkout-page">
        <p>Вы еще не выбрали места</p>
        <button onClick={() => navigate("/")}>На главную</button>
      </div>
    );
  }

  if (bookingSuccess) {
    return (
      <div className="checkout-page success-message">
        <h1>Успешно</h1>
        <p>Бронирование оформлено</p>

        <button onClick={() => navigate("/my-bookings")}>
          Мои билеты
        </button>

        <button onClick={() => navigate("/")}>На главную</button>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <h1>Оформление заказа</h1>

      <p>Фильм: {booking.movieTitle}</p>
      <p>Сеанс: {booking.session}</p>
      <p>Билетов: {ticketsCount}</p>
      <p>Итого: {totalPrice} сом</p>

      <form onSubmit={handleSubmit(onSubmit)} className="checkout-form">
        <div>
          <label>Имя</label>
          <input
            {...register("firstName", { required: "Введите имя" })}
            className="search-input"
          />
          {errors.firstName && <p style={{color: "red"}}>{errors.firstName.message}</p>}
        </div>

        <div>
          <label>Фамилия</label>
          <input
            {...register("lastName", { required: "Введите фамилию" })}
            className="search-input"
          />
          {errors.lastName && <p style={{color: "red"}}>{errors.lastName.message}</p>}
        </div>

        <div>
          <label>Email</label>
          <input
            {...register("email", {
              required: "Введите email",
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: "Неверный email",
              },
            })}
            className="search-input"
          />
          {errors.email && <p style={{color: "red"}}>{errors.email.message}</p>}
        </div>

        <div>
          <label>Телефон</label>
          <input
            {...register("phone", {
              required: "Введите телефон",
              minLength: { value: 7, message: "Слишком короткий номер" },
            })}
            className="search-input"
          />
          {errors.phone && <p style={{color: "red"}}>{errors.phone.message}</p>}
        </div>

        <button type="submit" className="checkout-btn">
          Подтвердить
        </button>
      </form>
    </div>
  );
}

export default CheckoutPage;