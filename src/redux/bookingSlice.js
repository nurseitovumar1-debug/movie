import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const BASE_URL = "https://a050aecbad7a278d.mokky.dev/bookings";

export const getBooking = createAsyncThunk(
  "booking/getBooking",
  async () => {
    const res = await fetch(BASE_URL);
    return res.json();
  }
);

export const saveBooking = createAsyncThunk(
  "booking/saveBooking",
  async (booking) => {
    const res = await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(booking),
    });

    return res.json();
  }
);

export const deleteBooking = createAsyncThunk(
  "booking/deleteBooking",
  async (id) => {
    await fetch(`${BASE_URL}/${id}`, {
      method: "DELETE",
    });

    return id;
  }
);

const bookingSlice = createSlice({
  name: "booking",
  initialState: {
    list: [],
    loading: false,
    movieId: null,
    movieTitle: "",
    session: "",
    selectedSeats: [],
  },
  reducers: {
    setMovieAndSession: (state, action) => {
      const { movieId, movieTitle, session } = action.payload;

      if (state.movieId !== movieId || state.session !== session) {
        state.selectedSeats = [];
      }

      state.movieId = movieId;
      state.movieTitle = movieTitle;
      state.session = session;
    },

    selectSeat: (state, action) => {
      const seatId = action.payload;

      if (state.selectedSeats.includes(seatId)) {
        state.selectedSeats = state.selectedSeats.filter((id) => id !== seatId);
      } else {
        state.selectedSeats.push(seatId);
      }
    },

    resetBooking: (state) => {
      state.movieId = null;
      state.movieTitle = "";
      state.session = "";
      state.selectedSeats = [];
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(getBooking.fulfilled, (state, action) => {
        state.list = action.payload;
      })

      .addCase(saveBooking.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })

      .addCase(deleteBooking.fulfilled, (state, action) => {
        state.list = state.list.filter((b) => b.id !== action.payload);
      });
  },
});

export const { setMovieAndSession, selectSeat, resetBooking } =
  bookingSlice.actions;

export default bookingSlice.reducer;