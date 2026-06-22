'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import CheckoutModal from '@/components/CheckoutModal';
import { useCheckout } from '@/hooks/useCheckout';

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, clearCart, totalPrice } = useCart();
  const { result, loading, error, checkout, resetResult } = useCheckout();
  const router = useRouter();

  const handleCheckout = async () => {
    if (!items.length) return;
    await checkout(items);
    clearCart();
  };

  const handleModalClose = () => {
    resetResult();
    router.push('/');
  };

  /* Empty state */
  if (!items.length && !result) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center animate-fade-in">
        <div className="w-24 h-24 bg-indigo-50 rounded-full flex items-center justify-center mb-5">
          <svg className="w-12 h-12 text-indigo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </div>
        <h2 className="font-heading text-xl font-bold text-gray-700 mb-2">ตะกร้าว่างเปล่า</h2>
        <p className="text-gray-400 text-sm mb-7">ยังไม่มีสินค้าในตะกร้า ไปเลือกของกันเลย!</p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-2xl font-semibold text-sm hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-200"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          ไปเลือกสินค้า
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-heading text-2xl font-bold text-indigo-900">ตะกร้าสินค้า</h1>
          <p className="text-gray-400 text-sm mt-0.5">{items.length} รายการสินค้า</p>
        </div>
        {items.length > 0 && (
          <button
            onClick={clearCart}
            className="flex items-center gap-1.5 text-sm text-red-400 hover:text-red-600 hover:bg-red-50 px-3 py-2 rounded-xl transition-colors font-medium"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            ล้างตะกร้า
          </button>
        )}
      </div>

      {/* Error banner */}
      {error && (
        <div className="mb-4 flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-2xl text-red-700 text-sm animate-fade-in">
          <svg className="w-4 h-4 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
          <span>{error}</span>
        </div>
      )}

      {/* Cart items */}
      <div className="space-y-3 mb-6">
        {items.map(item => (
          <div
            key={item.productId}
            className="bg-white rounded-2xl border border-indigo-50 shadow-sm p-4 hover:shadow-md transition-shadow animate-fade-in"
          >
            <div className="flex items-start gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <code className="text-xs font-mono font-bold text-indigo-500 bg-indigo-50 px-1.5 py-0.5 rounded">
                    {item.code}
                  </code>
                </div>
                <h3 className="font-heading font-semibold text-gray-800 text-[15px] leading-snug">
                  {item.name}
                </h3>
                <p className="text-indigo-600 font-bold text-sm mt-0.5">฿{item.price.toFixed(2)} / ชิ้น</p>
              </div>
              <button
                onClick={() => removeFromCart(item.productId)}
                className="text-gray-300 hover:text-red-400 hover:bg-red-50 p-1.5 rounded-lg transition-colors flex-shrink-0"
                title="ลบสินค้า"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-50">
              {/* Quantity stepper */}
              <div className="flex items-center gap-1">
                <button
                  onClick={() => updateQuantity(item.productId, -1)}
                  className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-700 font-bold text-lg hover:bg-indigo-100 active:scale-90 transition-all flex items-center justify-center leading-none"
                >
                  −
                </button>
                <span className="w-10 text-center font-heading font-bold text-gray-800 tabular-nums">
                  {item.quantity}
                </span>
                <button
                  onClick={() => updateQuantity(item.productId, +1)}
                  disabled={item.quantity >= item.maxStock}
                  className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-700 font-bold text-lg hover:bg-indigo-100 active:scale-90 transition-all flex items-center justify-center leading-none disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  +
                </button>
                <span className="text-xs text-gray-300 ml-1 font-medium">/ {item.maxStock}</span>
              </div>

              {/* Subtotal */}
              <span className="font-heading font-bold text-gray-900 tabular-nums">
                ฿{(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Order summary card */}
      <div className="bg-white rounded-2xl border border-indigo-100 shadow-md shadow-indigo-50 p-6">
        <h2 className="font-heading font-bold text-gray-800 mb-4">สรุปคำสั่งซื้อ</h2>

        <div className="space-y-2 text-sm text-gray-600 mb-4">
          {items.map(i => (
            <div key={i.productId} className="flex justify-between">
              <span>{i.name} × {i.quantity}</span>
              <span className="tabular-nums font-medium text-gray-700">฿{(i.price * i.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>

        <div className="border-t border-dashed border-indigo-100 pt-4 mb-5">
          <div className="flex justify-between items-center">
            <span className="text-gray-500 text-sm">ค่าจัดส่ง</span>
            <span className="text-emerald-500 text-sm font-semibold">ฟรี 🎉</span>
          </div>
          <div className="flex justify-between items-center mt-3">
            <span className="font-heading font-bold text-lg text-indigo-900">ยอดชำระทั้งสิ้น</span>
            <span className="font-heading font-extrabold text-2xl text-indigo-700 tabular-nums">
              ฿{totalPrice.toFixed(2)}
            </span>
          </div>
        </div>

        <button
          onClick={handleCheckout}
          disabled={loading || !items.length}
          className="w-full flex items-center justify-center gap-2.5 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white py-4 rounded-2xl font-heading font-bold text-base transition-all duration-150 shadow-lg shadow-indigo-300/50 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              กำลังดำเนินการ...
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              ชำระเงิน ฿{totalPrice.toFixed(2)}
            </>
          )}
        </button>

        <Link
          href="/"
          className="block text-center text-indigo-400 hover:text-indigo-600 text-sm font-medium mt-4 transition-colors"
        >
          ← เลือกสินค้าเพิ่มเติม
        </Link>
      </div>

      {result && <CheckoutModal result={result} onClose={handleModalClose} />}
    </div>
  );
}
