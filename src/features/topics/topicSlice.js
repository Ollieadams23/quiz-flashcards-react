import { createSlice } from "@reduxjs/toolkit";



//initailstate
const initialState = {
    topics: {}
};

//topicSlice
export const topicsSlice = createSlice({
    name: "topics",
    initialState,
    reducers: {
        addTopic: (state, action) => {
            const { id, name, icon } = action.payload;
            state.topics[id] = {
                id,
                name,
                icon,
                quizIds: []
            };
        },
        // Add a quiz's id to the associated topic's quizIds array
        // Payload: { id, name, topicId, cardIds }
        addQuizId: (state, action) => {
            const { id, topicId } = action.payload;
            state.topics[topicId].quizIds.push(id);
        }
    }
});

// Selector
export const selectTopics = (state) => state.topics.topics;

// Export action creators and reducer
export const { addTopic, addQuizId } = topicsSlice.actions;
export default topicsSlice.reducer;