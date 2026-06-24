import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const BASE_URL = "https://a050aecbad7a278d.mokky.dev/movies";

export const getMovies = createAsyncThunk("movies/getMovies", async () => {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error("Ошибка загрузки");
  return res.json();
});

export const addMovie = createAsyncThunk("movies/addMovie", async (movie) => {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(movie),
  });
  return res.json();
});

export const deleteMovie = createAsyncThunk("movies/deleteMovie", async (id) => {
  await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
  return id;
});

const moviesSlice = createSlice({
  name: "movies",
  initialState: {
    list: [],
    loading: false,
    error: null,
    search: "",
    genre: "all",
  },

  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
    },
    setGenre: (state, action) => {
      state.genre = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(getMovies.pending, (state) => {
        state.loading = true;
      })
      .addCase(getMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(getMovies.rejected, (state) => {
        state.loading = false;
      })

      .addCase(addMovie.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })

      .addCase(deleteMovie.fulfilled, (state, action) => {
        state.list = state.list.filter((m) => m.id !== action.payload);
      });
  },
});

export const { setSearch, setGenre } = moviesSlice.actions;
export default moviesSlice.reducer;