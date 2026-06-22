import apiClient from '../lib/axios';
import { CheckoutResult } from '../types';

interface CheckoutPayload {
  productId: number;
  quantity: number;
}

export const submitCheckout = async (items: CheckoutPayload[]): Promise<CheckoutResult> => {
  const { data } = await apiClient.post<CheckoutResult>('/api/checkout', { items });
  return data;
};
