import { createAsyncThunk } from "@reduxjs/toolkit";
import { Category } from "./CategorySlice";
import { createCategory,deleteCategoryById,getCategories,updateCategory } from "./api";

// Fetch all categories
export const fetchCategories = createAsyncThunk<Category[]>(
  "category/fetchCategories",
  async (_, { rejectWithValue }) => {
    try {
      return await getCategories();
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to fetch categories");
    }
  }
);

// Add a new category
export const addCategoryAsync = createAsyncThunk<Category, Category>(
  "category/addCategory",
  async (category, { rejectWithValue }) => {
    try {
      return await createCategory(category);
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to add category");
    }
  }
);


// Update a category
export const updateCategoryAsync = createAsyncThunk<Category, Category>(
  "category/updateCategory",
  async (category, { rejectWithValue }) => {
    try {
      return await updateCategory(category);
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to add category");
    }
  }
);

// Delete a category
export const deleteCategoryAsync = createAsyncThunk<number, number>(
  "category/deleteCategory",
  async (id, { rejectWithValue }) => {
    try {
      await deleteCategoryById(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to delete category");
    }
  }
);
