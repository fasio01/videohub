import { createSlice } from "@reduxjs/toolkit";

const favouriteslice = createSlice({
    name: 'favourite',
    initialState: {
        favourite:  []
    },
    reducers: {
        addfavourite: (state, action) => {

            const video = action.payload
            const exist = state.favourite.some((f) => f.id === video.id)
            if (!exist) {
                state.favourite.push(video)
            }

        },
        removefavourite: (state, action) => {
            const id = action.payload;
            state.favourite = state.favourite.filter((f) => f.id !== id)
        }
    }
})

export const { addfavourite, removefavourite } = favouriteslice.actions
export default favouriteslice.reducer