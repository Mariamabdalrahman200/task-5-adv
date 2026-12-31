import { configureStore } from "@reduxjs/toolkit";
import blogReducer from "./../slices/blogSlice"

const store = configureStore({
  reducer: {
    blogs: blogReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export default store;