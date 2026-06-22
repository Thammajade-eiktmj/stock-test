'use client';

import ProductCard from '@/components/ProductCard';
import { useProducts } from '@/hooks/useProducts';

export default function HomePage() {
  const { products, loading, error, refetch } = useProducts();

  const inStock = products.filter(p => p.quantity > 0).length;
  const outOfStock = products.filter(p => p.quantity === 0).length;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Page header */}
      <div className="mb-8 animate-fade-in">
        <h1 className="font-heading text-3xl font-bold text-indigo-900 mb-1">สินค้าทั้งหมด</h1>
        {!loading && !error && (
          <div className="flex items-center gap-3 text-sm text-gray-500 mt-2">
            <span>{products.length} รายการ</span>
            <span className="text-gray-300">·</span>
            <span className="text-emerald-600 font-medium">{inStock} มีสต้อก</span>
            {outOfStock > 0 && (
              <>
                <span className="text-gray-300">·</span>
                <span className="text-red-500 font-medium">{outOfStock} หมดสต้อก</span>
              </>
            )}
            <button
              onClick={refetch}
              className="ml-auto flex items-center gap-1.5 text-indigo-500 hover:text-indigo-700 text-xs font-medium hover:bg-indigo-50 px-2.5 py-1.5 rounded-lg transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              รีเฟรช
            </button>
          </div>
        )}
      </div>

      {/* Loading state */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-24 gap-4">
          <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
          <p className="text-gray-400 text-sm">กำลังโหลดสินค้า...</p>
        </div>
      )}

      {/* Error state */}
      {!loading && error && (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
            </svg>
          </div>
          <p className="text-gray-700 font-medium mb-2">เชื่อมต่อ Backend ไม่ได้</p>
          <p className="text-gray-400 text-sm mb-5 max-w-sm">{error}</p>
          <button
            onClick={refetch}
            className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors"
          >
            ลองใหม่
          </button>
        </div>
      )}

      {/* Product grid */}
      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {products.map((product, i) => (
            <div key={product.id} style={{ animationDelay: `${i * 60}ms` }}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
