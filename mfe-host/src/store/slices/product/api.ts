import axios from "axios";
import { Product } from "./ProductSlice";

const API_BASE = "https://api.escuelajs.co/api/v1/products";

export const getProducts = async (): Promise<Product[]> => {
  const response = await axios.get(API_BASE);
  return response.data;
};

export const createProduct = async (product: Product): Promise<Product> => {
  const response = await axios.post(API_BASE, product);
  return response.data;
};
export const updateProduct = async (product: Product): Promise<Product> => {
  let payload:any = {...product};
  delete payload.id;
  delete payload.categoryId;
  console.log({payload,product});
  const response = await axios.put(`${API_BASE}/${product?.id}`, payload);
  
  return response.data;
};

export const deleteProductById = async (id: number): Promise<void> => {
  await axios.delete(`${API_BASE}/${id}`);
};
