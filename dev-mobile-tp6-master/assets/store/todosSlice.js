import { createSlice } from "@reduxjs/toolkit";
const todosSlice = createSlice({
name: "todos",
initialState: [
    { id: 1, title: "Faire les courses" },
    { id: 2, title: "Sortir le chien" },
    { id: 3, title: "Coder une app RN" },
],
reducers: {
 addTodo: (state, action) => {
    if (!state.find(t => t.id === action.payload.id)) {
        state.push(action.payload);
    }
 },
 removeTodo: (state, action) => {
 return state.filter((t) => t.id !== action.payload);
 },
},
});
export const { addTodo, removeTodo } = todosSlice.actions;
export default todosSlice.reducer;
