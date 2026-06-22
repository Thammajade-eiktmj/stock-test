import React from 'react';
import { View, Text, ScrollView, Pressable, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useCart } from '../context/CartContext';
import { useCheckout } from '../hooks/useCheckout';
import CheckoutModal from '../components/CheckoutModal';

export default function CartScreen() {
  const { items, removeFromCart, updateQuantity, clearCart, totalPrice } = useCart();
  const { result, loading, error, checkout, resetResult } = useCheckout();
  const navigation = useNavigation();

  const handleCheckout = async () => {
    if (!items.length) return;
    await checkout(items);
    clearCart();
  };

  const handleModalClose = () => {
    resetResult();
    navigation.navigate('Products' as never);
  };

  if (!items.length && !result) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-50 px-6">
        <View className="w-24 h-24 bg-indigo-50 rounded-full items-center justify-center mb-5">
          <Text style={{ fontSize: 48 }}>🛒</Text>
        </View>
        <Text className="text-xl font-bold text-gray-700 mb-2">ตะกร้าว่างเปล่า</Text>
        <Text className="text-gray-400 text-sm text-center mb-7">
          ยังไม่มีสินค้าในตะกร้า ไปเลือกของกันเลย!
        </Text>
        <Pressable
          onPress={() => navigation.navigate('Products' as never)}
          android_ripple={{ color: '#ffffff40' }}
          className="bg-indigo-600 active:bg-indigo-700 px-6 py-3 rounded-2xl"
        >
          <Text className="text-white font-semibold">ไปเลือกสินค้า</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50">
      {/* Header bar */}
      <View className="flex-row items-center justify-between px-4 py-2.5 bg-white border-b border-gray-100">
        <Text className="text-gray-400 text-sm">{items.length} รายการสินค้า</Text>
        {items.length > 0 && (
          <Pressable
            onPress={clearCart}
            className="flex-row items-center px-3 py-1.5 rounded-xl active:bg-red-50"
          >
            <Text className="text-red-400 text-sm font-medium">🗑 ล้างตะกร้า</Text>
          </Pressable>
        )}
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ padding: 16 }}>
        {/* Error banner */}
        {error ? (
          <View className="p-4 bg-red-50 border border-red-200 rounded-2xl mb-3">
            <Text className="text-red-700 text-sm">{error}</Text>
          </View>
        ) : null}

        {/* Cart items */}
        {items.map(item => (
          <View
            key={item.productId}
            className="bg-white rounded-2xl border border-indigo-50 p-4 mb-3"
          >
            <View className="flex-row items-start">
              <View className="flex-1">
                <View className="bg-indigo-50 px-2 py-0.5 rounded-md self-start mb-1">
                  <Text className="text-xs font-bold text-indigo-600">{item.code}</Text>
                </View>
                <Text className="font-semibold text-gray-800 text-sm leading-snug">{item.name}</Text>
                <Text className="text-indigo-600 font-bold text-sm mt-0.5">
                  ฿{item.price.toFixed(2)} / ชิ้น
                </Text>
              </View>
              <Pressable
                onPress={() => removeFromCart(item.productId)}
                className="p-1.5 rounded-lg active:bg-red-50 ml-2"
              >
                <Text className="text-gray-300 text-base">✕</Text>
              </Pressable>
            </View>

            <View className="flex-row items-center justify-between mt-3 pt-3 border-t border-gray-50">
              <View className="flex-row items-center">
                <Pressable
                  onPress={() => updateQuantity(item.productId, -1)}
                  className="w-8 h-8 rounded-xl bg-indigo-50 items-center justify-center active:bg-indigo-100"
                >
                  <Text className="text-indigo-700 font-bold text-lg">−</Text>
                </Pressable>
                <Text className="w-10 text-center font-bold text-gray-800">{item.quantity}</Text>
                <Pressable
                  onPress={() => updateQuantity(item.productId, +1)}
                  disabled={item.quantity >= item.maxStock}
                  className="w-8 h-8 rounded-xl bg-indigo-50 items-center justify-center active:bg-indigo-100 disabled:opacity-30"
                >
                  <Text className="text-indigo-700 font-bold text-lg">+</Text>
                </Pressable>
                <Text className="text-xs text-gray-300 ml-2">/ {item.maxStock}</Text>
              </View>
              <Text className="font-bold text-gray-900">
                ฿{(item.price * item.quantity).toFixed(2)}
              </Text>
            </View>
          </View>
        ))}

        {/* Order summary */}
        <View className="bg-white rounded-2xl border border-indigo-100 p-6 mt-2 mb-4">
          <Text className="font-bold text-gray-800 mb-4">สรุปคำสั่งซื้อ</Text>

          <View className="mb-4">
            {items.map(i => (
              <View key={i.productId} className="flex-row justify-between py-1">
                <Text className="text-gray-600 text-sm flex-1">{i.name} × {i.quantity}</Text>
                <Text className="text-gray-700 text-sm font-medium ml-4">
                  ฿{(i.price * i.quantity).toFixed(2)}
                </Text>
              </View>
            ))}
          </View>

          <View className="border-t border-dashed border-indigo-100 pt-4 mb-5">
            <View className="flex-row justify-between items-center">
              <Text className="text-gray-500 text-sm">ค่าจัดส่ง</Text>
              <Text className="text-emerald-500 text-sm font-semibold">ฟรี 🎉</Text>
            </View>
            <View className="flex-row justify-between items-center mt-3">
              <Text className="font-bold text-lg text-indigo-900">ยอดชำระทั้งสิ้น</Text>
              <Text className="font-extrabold text-2xl text-indigo-700">
                ฿{totalPrice.toFixed(2)}
              </Text>
            </View>
          </View>

          <Pressable
            onPress={handleCheckout}
            disabled={loading || !items.length}
            android_ripple={{ color: '#ffffff40' }}
            className="bg-indigo-600 active:bg-indigo-700 disabled:opacity-60 py-4 rounded-2xl items-center"
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text className="text-white font-bold text-base">
                ชำระเงิน ฿{totalPrice.toFixed(2)}
              </Text>
            )}
          </Pressable>
        </View>
      </ScrollView>

      {result && <CheckoutModal result={result} onClose={handleModalClose} />}
    </View>
  );
}
