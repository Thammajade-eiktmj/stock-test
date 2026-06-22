import React from 'react';
import { Modal, View, Text, Pressable, ScrollView } from 'react-native';
import { CheckoutResult } from '../types';

export default function CheckoutModal({
  result,
  onClose,
}: {
  result: CheckoutResult;
  onClose: () => void;
}) {
  return (
    <Modal visible transparent animationType="fade" onRequestClose={onClose}>
      <View className="flex-1 bg-black/50 items-center justify-center p-4">
        <View className="bg-white rounded-3xl w-full overflow-hidden" style={{ maxWidth: 420 }}>
          {/* Green header */}
          <View className="bg-emerald-500 py-8 items-center">
            <View
              className="w-16 h-16 rounded-full items-center justify-center mb-3"
              style={{ backgroundColor: 'rgba(255,255,255,0.25)' }}
            >
              <Text className="text-white font-bold text-3xl">✓</Text>
            </View>
            <Text className="text-2xl font-bold text-white">ชำระเงินสำเร็จ!</Text>
            <Text className="text-sm mt-1" style={{ color: '#d1fae5' }}>
              ขอบคุณที่ใช้บริการ EIK Stock
            </Text>
          </View>

          <ScrollView style={{ maxHeight: 400 }}>
            <View className="p-6">
              {/* Items list */}
              <View className="bg-gray-50 rounded-2xl p-4 mb-5">
                <Text className="text-xs font-semibold text-gray-400 uppercase mb-3">
                  รายการสั่งซื้อ
                </Text>
                {result.items.map(item => (
                  <View key={item.productId} className="flex-row justify-between items-start py-1">
                    <View className="flex-1 flex-row flex-wrap">
                      <Text className="text-gray-700 font-medium text-sm">{item.name}</Text>
                      <Text className="text-gray-400 text-sm"> × {item.quantity}</Text>
                    </View>
                    <Text className="font-semibold text-gray-800 text-sm ml-4">
                      ฿{item.subtotal.toFixed(2)}
                    </Text>
                  </View>
                ))}
              </View>

              {/* Total */}
              <View className="flex-row justify-between items-center bg-indigo-50 rounded-2xl px-5 py-4 mb-6">
                <Text className="font-semibold text-indigo-900">ยอดชำระทั้งสิ้น</Text>
                <Text className="font-extrabold text-2xl text-indigo-700">
                  ฿{result.total.toFixed(2)}
                </Text>
              </View>

              <Pressable
                onPress={onClose}
                android_ripple={{ color: '#ffffff40' }}
                className="bg-indigo-600 active:bg-indigo-700 py-3.5 rounded-2xl items-center"
              >
                <Text className="text-white font-semibold text-base">กลับไปเลือกสินค้า</Text>
              </Pressable>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}
