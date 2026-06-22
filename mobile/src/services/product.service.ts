import apiClient from '../lib/axios';
import { Product } from '../types';

export const getProducts = async (): Promise<Product[]> => {
  const { data } = await apiClient.get<Product[]>('/api/products');
  return data;
};
