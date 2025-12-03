import { createSlice } from "@reduxjs/toolkit";

// Initial state: cards stored as an object keyed by id
const initialState = {
    cards: {}
};

// Create the cards slice
const cardsSlice = createSlice({
    name: "cards",
    initialState,
    reducers: {
        // Add a new card to state
        // Payload: { id, front, back }
        addCard: (state, action) => {
            const { id, front, back } = action.payload;
            state.cards[id] = {
                id,
                front,
                back
            };
        }
    }
});

// Selector to get a specific card by id
export const selectCardById = (id) => (state) => state.cards.cards[id];

// Export action creators and reducer
export const { addCard } = cardsSlice.actions;
export default cardsSlice.reducer;
