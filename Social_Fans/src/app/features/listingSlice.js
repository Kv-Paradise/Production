import { createSlice } from "@reduxjs/toolkit";
import { dummmyListings } from "../../assets/assets";

const listingSlice = createSlice({
    name: "listing",
    initialState: {
        listings: dummyListings,
        userListings: dummmyListings,
        balance: {
            earned: 0,
            withdraw: 0,
            available: 0
        }
    },
    reducers: {
        setListings: (state, action) => {
            state.listings = action.payload;

        }
    }
});

export const { setListings } = listingSlice.actions;
export default listingSlice.reducer;