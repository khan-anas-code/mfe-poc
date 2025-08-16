import { createAsyncThunk } from "@reduxjs/toolkit";
import { Product } from "./ProductSlice";
import { getProducts, createProduct, deleteProductById, updateProduct } from "./api";

// Fetch all products
export const fetchProducts = createAsyncThunk<Product[]>(
  "product/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      return await getProducts();
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to fetch products");
    }
  }
);

// Add a new product
export const addProductAsync = createAsyncThunk<Product, Product>(
  "product/addProduct",
  async (product, { rejectWithValue }) => {
    try {
      return await createProduct(product);
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to add product");
    }
  }
);
export const updateProductAsync = createAsyncThunk<Product, Product>(
  "product/updateProduct",
  async (product, { rejectWithValue }) => {
    console.log({product});
    try {
      return await updateProduct(product);
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to add product");
    }
  }
);

// Delete a product
export const deleteProductAsync = createAsyncThunk<number, number>(
  "product/deleteProduct",
  async (id, { rejectWithValue }) => {
    try {
      await deleteProductById(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to delete product");
    }
  }
);
