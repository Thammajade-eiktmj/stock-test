'use client';

import { useState } from 'react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';

const CATEGORY_EMOJI: Record<string, string> = {
  P001: '☕', P002: '💧', P003: '🍞', P004: '🥛',
  P005: '🍫', P006: '🍜', P007: '🥤', P008: '🧺',
};

function StockBadge({ qty }: { qty: number }) {
  if (qty === 0) return (
    <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-red-100 text-red-700">
      <span className="w-1.5 h-1.5 rounded-full bg-red-500 inline-block" />
      หมดสต้อก
    </span>
  );
  if (qty <= 10) return (
    <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-100 text-amber-700">
      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 inline-block animate-pulse" />
      เหลือ {qty} ชิ้น
    </span>
  );
  return (
    <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700">
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
      {qty} ชิ้น
    </span>
  );
}

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart, items } = useCart();
  const [feedback, setFeedback] = useState<'idle' | 'added' | 'max'>('idle');

  const cartItem = items.find(i => i.productId === product.id);
  const inCartQty = cartItem?.quantity ?? 0;
  const isOutOfStock = product.quantity === 0;

  const handleAdd = () => {
    const result = addToCart(product);
    if (result === 'max_stock') {
      setFeedback('max');
      setTimeout(() => setFeedback('idle'), 1800);
    } else if (result !== 'out_of_stock') {
      setFeedback('added');
      setTimeout(() => setFeedback('idle'), 1200);
    }
  };

  const emoji = CATEGORY_EMOJI[product.code] ?? '📦';

  return (
    <div className="group bg-white rounded-2xl border border-indigo-50 shadow-sm hover:shadow-lg hover:shadow-indigo-100/60 hover:-translate-y-0.5 transition-all duration-200 overflow-hidden animate-fade-in">
      {/* Top color bar */}
      <div className="h-1.5 bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-400" />

      {/* Emoji area */}
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 flex items-center justify-center py-6 text-5xl select-none">
        {emoji}
      </div>

      <div className="p-4">
        {/* Code + stock */}
        <div className="flex items-center justify-between mb-2.5">
          <code className="text-xs font-mono font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md tracking-wider">
            {product.code}
          </code>
          <StockBadge qty={product.quantity} />
        </div>

        {/* Name */}
        <h3 className="font-heading font-semibold text-gray-800 text-[15px] leading-snug mb-3 min-h-[2.5rem]">
          {product.name}
        </h3>

        {/* Price */}
        <div className="flex items-baseline gap-1 mb-4">
          <span className="font-heading font-bold text-2xl text-indigo-700">
            ฿{product.price.toFixed(2)}
          </span>
          <span className="text-xs text-gray-400 font-medium">/ ชิ้น</span>
        </div>

        {/* In-cart indicator */}
        {inCartQty > 0 && (
          <div className="flex items-center gap-1.5 text-xs text-indigo-700 bg-indigo-50 rounded-xl px-3 py-1.5 mb-3 font-medium">
            <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3z" />
            </svg>
            ในตะกร้า {inCartQty} ชิ้น
          </div>
        )}

        {/* Add to cart button */}
        <button
          onClick={handleAdd}
          disabled={isOutOfStock}
          className={`w-full py-2.5 px-4 rounded-xl text-sm font-semibold transition-all duration-150 flex items-center justify-center gap-2 active:scale-95
            ${isOutOfStock
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : feedback === 'added'
              ? 'bg-emerald-500 text-white shadow-md shadow-emerald-200'
              : feedback === 'max'
              ? 'bg-amber-100 text-amber-700'
              : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md shadow-indigo-200/60'
            }`}
        >
          {feedback === 'added' ? (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
              เพิ่มแล้ว!
            </>
          ) : feedback === 'max' ? (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
              </svg>
              ครบจำนวนสต้อกแล้ว
            </>
          ) : isOutOfStock ? (
            'สินค้าหมด'
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              เพิ่มลงตะกร้า
            </>
          )}
        </button>
      </div>
    </div>
  );
}
