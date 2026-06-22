import React from 'react';
import { View, Text, FlatList, Pressable, ActivityIndicator } from 'react-native';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';

export default function ProductsScreen() {
  const { products, loading, error, refetch } = useProducts();

  const inStock = products.filter(p => p.quantity > 0).length;
  const outOfStock = products.filter(p => p.quantity === 0).length;

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-50">
        <ActivityIndicator size="large" color="#4f46e5" />
        <Text className="text-gray-400 text-sm mt-4">กำลังโหลดสินค้า...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-50 px-6">
        <View className="w-16 h-16 bg-red-100 rounded-full items-center justify-center mb-4">
          <Text style={{ fontSize: 28 }}>⚠️</Text>
        </View>
        <Text className="text-gray-700 font-semibold text-center mb-2">เชื่อมต่อ Backend ไม่ได้</Text>
        <Text className="text-gray-400 text-sm text-center mb-5">{error}</Text>
        <Pressable
          onPress={refetch}
          android_ripple={{ color: '#ffffff40' }}
          className="bg-indigo-600 active:bg-indigo-700 px-5 py-2.5 rounded-xl"
        >
          <Text className="text-white text-sm font-medium">ลองใหม่</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50">
      {/* Stats bar */}
      <View className="flex-row items-center px-4 py-2.5 bg-white border-b border-gray-100">
        <Text className="text-gray-500 text-sm">{products.length} รายการ</Text>
        <Text className="text-gray-300 mx-2">·</Text>
        <Text className="text-emerald-600 text-sm font-medium">{inStock} มีสต้อก</Text>
        {outOfStock > 0 && (
          <>
            <Text className="text-gray-300 mx-2">·</Text>
            <Text className="text-red-500 text-sm font-medium">{outOfStock} หมดสต้อก</Text>
          </>
        )}
        <Pressable
          onPress={refetch}
          className="ml-auto px-2.5 py-1.5 rounded-lg active:bg-indigo-50"
        >
          <Text className="text-indigo-500 text-xs font-medium">รีเฟรช</Text>
        </Pressable>
      </View>

      <FlatList<Product>
        data={products}
        keyExtractor={item => String(item.id)}
        numColumns={2}
        renderItem={({ item }) => (
          <View className="flex-1 mx-1.5">
            <ProductCard product={item} />
          </View>
        )}
        columnWrapperStyle={{ paddingHorizontal: 10 }}
        contentContainerStyle={{ paddingTop: 12, paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
