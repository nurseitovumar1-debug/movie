import { configureStore } from "@reduxjs/toolkit";

import moviesReducer from "./moviesSlice";
import favoritesReducer from "./favoritesSlice";
import bookingReducer from "./bookingSlice";
import bookingsHistoryReducer from "./bookingsHistorySlice";

export const store = configureStore({
  reducer: {
    movies: moviesReducer,
    favorites: favoritesReducer,
    booking: bookingReducer,
    bookingsHistory: bookingsHistoryReducer,
  },
});