import SafeArea from "@/components/layout/SafeArea";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const APPLIANCES = [
  { id: "1", name: "Air Conditioner", watts: "736Watts - 1500Watts", qty: 3, icon: "snow" },
  { id: "2", name: "Smart TV", watts: "736Watts - 1500Watts", qty: 3, icon: "tv-outline" },
  { id: "3", name: "Microwave", watts: "200Watts", qty: 1, icon: "microwave-outline" },
  { id: "4", name: "Fridge", watts: "50Watts", qty: 1, icon: "cube-outline" },
  { id: "5", name: "Bulb", watts: "1.5Watts - 20Watts", qty: 10, icon: "bulb-outline" },
  { id: "6", name: "Cooker", watts: "2000Watts", qty: 1, icon: "flame-outline" },
  { id: "7", name: "Electric Kettle", watts: "2000Watts", qty: 1, icon: "cafe-outline" },
];

export default function Appliances() {
  const router = useRouter();
  const [search, setSearch] = useState("");

  // 🔍 Filter logic
  const filteredAppliances = APPLIANCES.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeArea>
      <View className="flex-1 bg-gray-100 px-4">
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View className="mt-2 mb-4">
            <Text className="text-lg font-semibold text-gray-900">
              Appliance Management
            </Text>
            <Text className="text-xs text-gray-400">
              Your consumption history here
            </Text>
          </View>

          {/* Search */}
          <View className="bg-gray-200 rounded-xl px-3 py-2 flex-row items-center mb-4">
            <Ionicons name="search" size={16} color="#888" />

            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search"
              placeholderTextColor="#999"
              className="flex-1 ml-2 text-sm text-gray-800"
            />

            <Ionicons name="mic-outline" size={16} color="#888" />
          </View>

          {/* List */}
          <View className="bg-white rounded-2xl p-3">
            {filteredAppliances.map((item, index) => (
              <TouchableOpacity
                key={item.id}
                onPress={() =>
                  router.push(`/(app)/(appliance)/${item.id}`)
                }
                className={`flex-row items-center justify-between py-3 ${
                  index !== filteredAppliances.length - 1
                    ? "border-b border-gray-100"
                    : ""
                }`}
              >
                {/* Left */}
                <View className="flex-row items-center">
                  <View className="w-10 h-10 bg-blue-100 rounded-xl items-center justify-center mr-3">
                    <Ionicons
                      name={item.icon as any}
                      size={18}
                      color="#1D4ED8"
                    />
                  </View>

                  <View>
                    <Text className="text-gray-900 text-sm font-medium">
                      {item.name}
                    </Text>
                    <Text className="text-gray-400 text-[11px]">
                      {item.watts}
                    </Text>
                  </View>
                </View>

                {/* Right */}
                <View className="flex-row items-center">
                  <Text className="text-gray-500 text-xs mr-2">
                    Qty: {item.qty}
                  </Text>
                  <Ionicons
                    name="chevron-forward"
                    size={16}
                    color="#999"
                  />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* Floating Add Button */}
        <TouchableOpacity
          onPress={() => router.push("/(app)/add-appliance")}
          className="absolute right-5 bg-blue-900 w-12 h-12 rounded-full items-center justify-center"
          style={{
            bottom: 120,
            elevation: 6,
            shadowColor: "#000",
            shadowOpacity: 0.2,
            shadowRadius: 6,
            shadowOffset: { width: 0, height: 3 },
          }}
        >
          <Ionicons name="add" size={22} color="white" />
        </TouchableOpacity>
      </View>
    </SafeArea>
  );
}