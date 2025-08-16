import {
  Action,
  combineReducers,
  configureStore,
  ThunkAction,
} from "@reduxjs/toolkit";
import productSlice from "./slices/product/ProductSlice";
import categorySlice from "./slices/category/CategorySlice";

const reducer = combineReducers({
  product: productSlice.reducer,
  category: categorySlice.reducer,
});
const store = configureStore({
  reducer,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispath = typeof store.dispatch;
export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;

export default store;
