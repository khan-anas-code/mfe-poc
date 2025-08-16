import axios from "axios";
import { Category } from "./CategorySlice";

const API_BASE = "https://api.escuelajs.co/api/v1/categories";

export const getCategories = async (): Promise<Category[]> => {
  const response = await axios.get(API_BASE);
  return response.data;
};

export const createCategory = async (category: Category): Promise<Category> => {
  const response = await axios.post(API_BASE, category);
  return response.data;
};
export const updateCategory = async (category: Category): Promise<Category> => {
  const response = await axios.post(`${API_BASE}/${category?.id}`, category);
  return response.data;
};

export const deleteCategoryById = async (id: number): Promise<void> => {
  await axios.delete(`${API_BASE}/${id}`);
};
