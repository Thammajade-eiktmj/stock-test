'use client';

import { useState } from 'react';
import { AxiosError } from 'axios';
import { CartItem, CheckoutResult } from '@/types';
import { submitCheckout } from '@/services/checkout.service';

export function useCheckout() {
  const [result, setResult] = useState<CheckoutResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const checkout = async (items: CartItem[]) => {
    setLoading(true);
    setError('');
    try {
      const data = await submitCheckout(
        items.map(i => ({ productId: i.productId, quantity: i.quantity }))
      );
      setResult(data);
    } catch (err) {
      const axiosErr = err as AxiosError<{ error: string }>;
      setError(axiosErr.response?.data?.error ?? axiosErr.message ?? 'เกิดข้อผิดพลาด');
    } finally {
      setLoading(false);
    }
  };

  const resetResult = () => setResult(null);

  return { result, loading, error, checkout, resetResult };
}
