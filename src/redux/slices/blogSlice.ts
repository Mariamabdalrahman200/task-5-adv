import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { BlogItem } from "../../interfaces";
import { blogsData } from "../../data/blogsData";

export interface BlogState {
  blogs: BlogItem[];
  currentPage : number;
}
const initialState: BlogState = {
  blogs: blogsData,
 
  currentPage: 1,
};

const blogSlice = createSlice({
  name: "blogs",
  initialState,
  reducers: {setCurrentPage: (state, action: PayloadAction<number>) => {
  state.currentPage = action.payload;
},}, 
});
export const { setCurrentPage } = blogSlice.actions;
export default blogSlice.reducer;