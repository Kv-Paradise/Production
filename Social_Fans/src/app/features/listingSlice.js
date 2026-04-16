import { createSlice } from "@reduxjs/toolkit";
import { dummyListings } from "../../assets/assets";
// import { dummmyListings } from "../../assets/assets";

const listingSlice = createSlice({
    name: "listing",
    initialState: {
        listings: dummyListings,
        userListings: dummyListings,
        balance: {
            earned: 0,
            withdraw: 0,
            available: 0
        }
    },
    reducers: {
        setListings: (state, action) => {
            state.listings = action.payload;
        },
        toggleFeatured: (state, action) => {
            const listingId = action.payload;
            const updateFeatured = (listing) =>
                listing.id === listingId ? { ...listing, featured: !listing.featured } : listing;

            state.listings = state.listings.map(updateFeatured);
            state.userListings = state.userListings.map(updateFeatured);
        }
    }
});

export const { setListings, toggleFeatured } = listingSlice.actions;
export default listingSlice.reducer;
