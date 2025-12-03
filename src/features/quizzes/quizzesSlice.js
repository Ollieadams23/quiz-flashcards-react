import { createSlice } from "@reduxjs/toolkit";

// Initial state: quizzes stored as an object keyed by id
const initialState = {
    quizzes: {}
};

// Create the quizzes slice
const quizzesSlice = createSlice({
    name: "quizzes",
    initialState,
    reducers: {
        // Add a new quiz to state
        // Payload: { id, name, topicId, cardIds }
        addQuiz: (state, action) => {
            const { id, name, topicId, cardIds } = action.payload;
            state.quizzes[id] = {
                id,
                name,
                topicId,
                cardIds
            };
        }
    }
});

// Selector to get all quizzes from state
export const selectQuizzes = (state) => state.quizzes.quizzes;

// Export action creators and reducer
export const { addQuiz } = quizzesSlice.actions;
export default quizzesSlice.reducer;
