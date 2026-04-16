import { createSlice } from '@reduxjs/toolkit';

const chatSlice = createSlice({
  name: 'chat',
  initialState: {
    listing: null,
    isOpen: false,
    chatId: null,
  },
  reducers: {
    setChat: (state, action) => {
      const payload = action.payload ?? null;
      const listing = payload?.listing ?? payload;

      state.listing = listing;
      state.isOpen = Boolean(listing);
      state.chatId = payload?.chatId ?? null;
    },
    clearChat: (state) => {
      state.listing = null;
      state.isOpen = false;
      state.chatId = null;
    }
  }
})

export const { setChat, clearChat } = chatSlice.actions;
export default chatSlice.reducer;
