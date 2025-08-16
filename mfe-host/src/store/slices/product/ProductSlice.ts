import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  fetchProducts,
  addProductAsync,
  deleteProductAsync,
  updateProductAsync,
} from "./thunks";

export interface Product {
  id: number;
  name: string;
  price: number;
  categoryId: number;
}

export interface ProductState {
  products: Product[];
  loading: boolean;
  error: string | null;
}

const initialState: ProductState = {
  products: [],
  loading: false,
  error: null,
};

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchProducts.fulfilled,
        (state, action: PayloadAction<Product[]>) => {
          state.loading = false;
          state.products = action.payload?.map((p) => ({
            ...p,
            categoryId: (p as any)?.category.id,
          }));
        }
      )
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(
        addProductAsync.fulfilled,
        (state, action: PayloadAction<Product>) => {
          state.products.push(action.payload);
        }
      )
      .addCase(
        updateProductAsync.fulfilled,
        (state, action: PayloadAction<Product>) => {
          state.products = state.products.map((p) =>
            p.id == action?.payload?.id ? action?.payload : p
          );
        }
      )
      .addCase(
        deleteProductAsync.fulfilled,
        (state, action: PayloadAction<number>) => {
          state.products = state.products.filter(
            (p) => p.id !== action.payload
          );
        }
      );
  },
});

export default productSlice;
