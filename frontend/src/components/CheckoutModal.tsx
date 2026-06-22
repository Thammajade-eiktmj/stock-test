'use client';

import { CheckoutResult } from '@/types';
import { useEffect } from 'react';

export default function CheckoutModal({
  result,
  onClose,
}: {
  result: CheckoutResult;
  onClose: () => void;
}) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in"
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl shadow-indigo-200/50 animate-slide-up overflow-hidden">
        {/* Green header */}
        <div className="bg-gradient-to-br from-emerald-400 to-teal-500 p-8 text-center">
          <div className="w-16 h-16 bg-white/30 rounded-full flex items-center justify-center mx-auto mb-3">
            <svg className="w-9 h-9 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="font-heading text-2xl font-bold text-white">ชำระเงินสำเร็จ!</h2>
          <p className="text-emerald-100 text-sm mt-1">ขอบคุณที่ใช้บริการ StockShop</p>
        </div>

        <div className="p-6">
          {/* Order items */}
          <div className="bg-gray-50 rounded-2xl p-4 mb-5 space-y-2">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">รายการสั่งซื้อ</p>
            {result.items.map(item => (
              <div key={item.productId} className="flex justify-between items-start text-sm">
                <div className="flex-1">
                  <span className="text-gray-700 font-medium">{item.name}</span>
                  <span className="text-gray-400 ml-1.5">× {item.quantity}</span>
                </div>
                <span className="font-semibold text-gray-800 ml-4 tabular-nums">
                  ฿{item.subtotal.toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className="flex justify-between items-center mb-6 bg-indigo-50 rounded-2xl px-5 py-4">
            <span className="font-heading font-semibold text-indigo-900">ยอดชำระทั้งสิ้น</span>
            <span className="font-heading font-extrabold text-2xl text-indigo-700 tabular-nums">
              ฿{result.total.toFixed(2)}
            </span>
          </div>

          <button
            onClick={onClose}
            className="w-full bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white py-3.5 rounded-2xl font-heading font-semibold text-base transition-all duration-150 shadow-lg shadow-indigo-200"
          >
            กลับไปเลือกสินค้า
          </button>
        </div>
      </div>
    </div>
  );
}
