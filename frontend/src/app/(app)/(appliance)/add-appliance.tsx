import SafeArea from "@/components/layout/SafeArea";
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";

export default function AddAppliance() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    quantity: "",
    wattage: "",
    voltage: "",
    room: "",
  });

  return (
    <SafeArea>
      <ScrollView
        className="flex-1 bg-gray-100 px-4"
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="flex-row items-center mb-6 mt-2">
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={20} color="#111" />
          </TouchableOpacity>

          <Text className="text-base font-semibold text-gray-900 ml-3">
            Add Appliance
          </Text>
        </View>

        {/* Appliance Type */}
        <View className="mb-4">
          <Text className="text-xs text-gray-600 mb-1">
            Appliance Type
          </Text>
          <TextInput
            placeholder="Enter application type"
            placeholderTextColor="#999"
            className="bg-white border border-gray-300 rounded-lg px-3 py-3 text-sm"
            value={form.name}
            onChangeText={(text) => setForm({ ...form, name: text })}
          />
        </View>

        {/* Quantity */}
        <View className="mb-4">
          <Text className="text-xs text-gray-600 mb-1">
            Quantity
          </Text>
          <TextInput
            placeholder="Enter no. of this appliance"
            placeholderTextColor="#999"
            keyboardType="numeric"
            className="bg-white border border-gray-300 rounded-lg px-3 py-3 text-sm"
            value={form.quantity}
            onChangeText={(text) => setForm({ ...form, quantity: text })}
          />
        </View>

        {/* Wattage & Voltage */}
        <View className="flex-row gap-3 mb-2">
          <View className="flex-1">
            <Text className="text-xs text-gray-600 mb-1">
              Rated Wattage (W)
            </Text>

            <View className="flex-row items-center bg-white border border-gray-300 rounded-lg px-3">
              <TextInput
                placeholder="e.g 1500"
                placeholderTextColor="#999"
                keyboardType="numeric"
                className="flex-1 py-3 text-sm"
                value={form.wattage}
                onChangeText={(text) =>
                  setForm({ ...form, wattage: text })
                }
              />
              <Text className="text-gray-400 text-xs">W</Text>
            </View>
          </View>

          <View className="flex-1">
            <Text className="text-xs text-gray-600 mb-1">
              Voltage (V)
            </Text>

            <View className="flex-row items-center bg-white border border-gray-300 rounded-lg px-3">
              <TextInput
                placeholder="e.g 220"
                placeholderTextColor="#999"
                keyboardType="numeric"
                className="flex-1 py-3 text-sm"
                value={form.voltage}
                onChangeText={(text) =>
                  setForm({ ...form, voltage: text })
                }
              />
              <Text className="text-gray-400 text-xs">V</Text>
            </View>
          </View>
        </View>

        {/* Helper text */}
        <Text className="text-[10px] text-gray-400 mb-4">
          Check manual or label at back of device to get accurate specs
        </Text>

        {/* Room */}
        <View className="mb-6">
          <Text className="text-xs text-gray-600 mb-1">
            Assign to Room (multiple entry)
          </Text>
          <TextInput
            placeholder="Enter room"
            placeholderTextColor="#999"
            className="bg-white border border-gray-300 rounded-lg px-3 py-3 text-sm"
            value={form.room}
            onChangeText={(text) => setForm({ ...form, room: text })}
          />
        </View>

        {/* Button */}
        <TouchableOpacity className="bg-blue-900 rounded-full py-4 flex-row items-center justify-center">
          <Ionicons name="add" size={18} color="white" />
          <Text className="text-white text-sm font-medium ml-2">
            Add Appliance
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeArea>
  );
}