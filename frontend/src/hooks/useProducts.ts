'use client';

import { useState, useEffect, useCallback } from 'react';
import { Product } from '@/types';
import { getProducts } from '@/services/product.service';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setProducts(await getProducts());
    } catch {
      setError('ไม่สามารถโหลดข้อมูลสินค้าได้ กรุณาตรวจสอบว่า Backend กำลังทำงาน (port 3001)');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return { products, loading, error, refetch: fetchProducts };
}
