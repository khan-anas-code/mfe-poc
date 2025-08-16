import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import {
  addCategoryAsync,
  deleteCategoryAsync,
  fetchCategories,
  updateCategoryAsync,
} from "./thunks";

export interface Category {
  id: number;
  name: string;
}

export interface CategoryState {
  categories: Category[];
  loading: boolean;
  error: string | null;
}

const initialState: CategoryState = {
  categories: [],
  loading: false,
  error: null,
};

const slice = createSlice({
  name: "category",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchCategories.fulfilled,
        (state, action: PayloadAction<Category[]>) => {
          state.loading = false;
          state.categories = action.payload;
        }
      )
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(
        addCategoryAsync.fulfilled,
        (state, action: PayloadAction<Category>) => {
          state.categories.push(action.payload);
        }
      )
      .addCase(
        updateCategoryAsync.fulfilled,
        (state, action: PayloadAction<Category>) => {
          state.categories = state.categories.map((c) =>
            c.id == action?.payload?.id ? action?.payload : c
          );
        }
      )
      .addCase(
        deleteCategoryAsync.fulfilled,
        (state, action: PayloadAction<number>) => {
          state.categories = state.categories.filter(
            (c) => c.id !== action.payload
          );
        }
      );
  },
});

export default slice;
