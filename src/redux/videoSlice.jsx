import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
const API_KEY = import.meta.env.VITE_PIXABAY_API_KEY;
const url = `https://pixabay.com/api/videos/`
export const getvideos = createAsyncThunk("videos/getvideos", async ({search="",category=""}) => {
    const res = await axios.get(url, {
        params: {
            key: API_KEY,
            q: search,
            category:category,
            per_page: 40
        }
    })
    return res.data.hits;
}
)
const videoslice = createSlice({
    name: "vidoes",
    initialState: {
        videos: [],
        loading: false,
        error: null,
         category: "",
    },
    reducers: {
  setCategory: (state, action) => {
        state.category = action.payload;
    }
    },
    extraReducers: (builder) => {

        builder

            // API START
            .addCase(getvideos.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            // API SUCCESS
            .addCase(getvideos.fulfilled, (state, action) => {
                state.loading = false;
                state.videos = action.payload;
            })

            // API ERROR
            .addCase(getvideos.rejected, (state) => {
                state.loading = false;
                state.error = "Something went wrong";
            });

    },
})
export const {setCategory} = videoslice.actions

export default videoslice.reducer