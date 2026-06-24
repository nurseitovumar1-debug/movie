import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const BASE_URL = "https://a050aecbad7a278d.mokky.dev/bookingsHistory";

export const getBookingsHistory = createAsyncThunk(
  "bookingsHistory/getBookingsHistory",
  async () => {
    const res = await fetch(BASE_URL);
    const data = await res.json();

    console.log(data);

    return data;
  }
);

export const addBookingToHistory = createAsyncThunk(
  "bookingsHistory/addBookingToHistory",
  async (booking) => {
    const res = await fetch(BASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(booking),
    });

    return res.json();
  }
);

const bookingsHistorySlice = createSlice({
  name: "bookingsHistory",
  initialState: {
    bookings: [],
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getBookingsHistory.fulfilled, (state, action) => {
        state.bookings = action.payload;
      })
      .addCase(addBookingToHistory.fulfilled, (state, action) => {
        state.bookings.unshift(action.payload);
      });
  },
});

export default bookingsHistorySlice.reducer;