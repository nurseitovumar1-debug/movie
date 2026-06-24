import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const BASE_URL = "https://a050aecbad7a278d.mokky.dev/favorites";

export const getFavorites = createAsyncThunk(
  "favorites/getFavorites",
  async () => {
    const res = await fetch(BASE_URL);
    return res.json();
  }
);

export const toggleFavorite = createAsyncThunk(
  "favorites/toggleFavorite",
  async (movie) => {
    const res = await fetch(BASE_URL);
    const data = await res.json();

    const existing = data.find((i) => i.movieId === movie.id);

    if (existing) {
      await fetch(`${BASE_URL}/${existing.id}`, {
        method: "DELETE",
      });

      return { type: "removed", movieId: movie.id };
    }

    const resAdd = await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ movieId: movie.id }),
    });

    const newItem = await resAdd.json();

    return { type: "added", item: newItem };
  }
);

const favoritesSlice = createSlice({
  name: "favorites",
  initialState: {
    items: [],
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getFavorites.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(toggleFavorite.fulfilled, (state, action) => {
        if (action.payload.type === "removed") {
          state.items = state.items.filter(
            (i) => i.movieId !== action.payload.movieId
          );
        } else {
          state.items.push(action.payload.item);
        }
      });
  },
});

export default favoritesSlice.reducer;