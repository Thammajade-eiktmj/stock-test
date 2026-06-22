import React, { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

const CATEGORY_EMOJI: Record<string, string> = {
  P001: '☕', P002: '💧', P003: '🍞', P004: '🥛',
  P005: '🍫', P006: '🍜', P007: '🥤', P008: '🧺',
};

function StockBadge({ qty }: { qty: number }) {
  if (qty === 0)
    return (
      <View className="flex-row items-center px-2 py-0.5 rounded-full bg-red-100">
        <View className="w-1.5 h-1.5 rounded-full bg-red-500 mr-1" />
        <Text className="text-xs font-semibold text-red-700">หมดสต้อก</Text>
      </View>
    );
  if (qty <= 10)
    return (
      <View className="flex-row items-center px-2 py-0.5 rounded-full bg-amber-100">
        <View className="w-1.5 h-1.5 rounded-full bg-amber-500 mr-1" />
        <Text className="text-xs font-semibold text-amber-700">เหลือ {qty} ชิ้น</Text>
      </View>
    );
  return (
    <View className="flex-row items-center px-2 py-0.5 rounded-full bg-emerald-100">
      <View className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1" />
      <Text className="text-xs font-semibold text-emerald-700">{qty} ชิ้น</Text>
    </View>
  );
}

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart, items } = useCart();
  const [feedback, setFeedback] = useState<'idle' | 'added' | 'max'>('idle');

  const cartItem = items.find(i => i.productId === product.id);
  const inCartQty = cartItem?.quantity ?? 0;
  const isOutOfStock = product.quantity === 0;
  const emoji = CATEGORY_EMOJI[product.code] ?? '📦';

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

  const btnBg = isOutOfStock
    ? 'bg-gray-100'
    : feedback === 'added'
    ? 'bg-emerald-500'
    : feedback === 'max'
    ? 'bg-amber-100'
    : 'bg-indigo-600';

  const btnText = isOutOfStock
    ? 'text-gray-400'
    : feedback === 'max'
    ? 'text-amber-700'
    : 'text-white';

  const btnLabel =
    feedback === 'added'
      ? '✓ เพิ่มแล้ว!'
      : feedback === 'max'
      ? '⚠ ครบจำนวนสต้อก'
      : isOutOfStock
      ? 'สินค้าหมด'
      : '+ เพิ่มลงตะกร้า';

  return (
    <View className="flex-1 bg-white rounded-2xl border border-indigo-50 overflow-hidden mb-3">
      <View className="h-1.5 bg-indigo-500" />
      <View className="bg-indigo-50 items-center justify-center py-5">
        <Text style={{ fontSize: 40 }}>{emoji}</Text>
      </View>
      <View className="p-3">
        <View className="flex-row items-center justify-between mb-2">
          <View className="bg-indigo-50 px-2 py-0.5 rounded-md">
            <Text className="text-xs font-bold text-indigo-600">{product.code}</Text>
          </View>
          <StockBadge qty={product.quantity} />
        </View>

        <Text className="font-semibold text-gray-800 text-sm leading-snug mb-2" numberOfLines={2}>
          {product.name}
        </Text>

        <Text className="font-bold text-lg text-indigo-700 mb-3">
          ฿{product.price.toFixed(2)}
          <Text className="text-xs text-gray-400 font-normal"> / ชิ้น</Text>
        </Text>

        {inCartQty > 0 && (
          <View className="flex-row items-center bg-indigo-50 rounded-xl px-3 py-1.5 mb-2">
            <Text className="text-xs text-indigo-700 font-medium">🛒 ในตะกร้า {inCartQty} ชิ้น</Text>
          </View>
        )}

        <Pressable
          onPress={handleAdd}
          disabled={isOutOfStock}
          android_ripple={{ color: '#ffffff40' }}
          className={`py-2.5 rounded-xl items-center justify-center active:opacity-75 ${btnBg}`}
        >
          <Text className={`text-xs font-semibold ${btnText}`}>{btnLabel}</Text>
        </Pressable>
      </View>
    </View>
  );
}
