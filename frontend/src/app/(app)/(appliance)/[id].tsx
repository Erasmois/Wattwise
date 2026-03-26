import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import SafeArea from "@/components/layout/SafeArea";
import { Ionicons } from "@expo/vector-icons";

const APPLIANCE_DATA: Record<
  string,
  { name: string; wattage: number; hoursPerDay: number; icon: any }
> = {
  "1": { name: "Air Conditioner", wattage: 1500, hoursPerDay: 8, icon: "snow" },
  "2": { name: "Refrigerator", wattage: 150, hoursPerDay: 24, icon: "cube-outline" },
  "3": { name: "Smart TV", wattage: 100, hoursPerDay: 6, icon: "tv-outline" },
  "4": { name: "Washing Machine", wattage: 500, hoursPerDay: 2, icon: "water-outline" },
};

export default function ApplianceDetail() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const appliance = APPLIANCE_DATA[id] ?? APPLIANCE_DATA["1"];

  const dailyKwh = (appliance.wattage * appliance.hoursPerDay) / 1000;
  const monthlyKwh = dailyKwh * 30;
  const monthlyCost = monthlyKwh * 225;

  const isHighConsumer = dailyKwh > 5;

  return (
    <SafeArea>
      <View className="flex-1 bg-gray-100 px-4">
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 120 }} // 👈 FIX for button space
        >
          {/* Header */}
          <View className="flex-row items-center mt-2 mb-6">
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={20} color="#111" />
            </TouchableOpacity>

            <Text className="text-base font-semibold text-gray-900 ml-3">
              {appliance.name}
            </Text>
          </View>

          {/* Hero Card */}
          <View className="bg-white rounded-2xl p-5 items-center mb-5 border border-blue-100">
            <View className="w-16 h-16 bg-blue-100 rounded-2xl items-center justify-center mb-3">
              <Ionicons name={appliance.icon} size={28} color="#1D4ED8" />
            </View>

            <Text className="text-gray-900 text-lg font-semibold mb-1">
              {appliance.name}
            </Text>

            <Text className="text-gray-400 text-sm mb-2">
              {appliance.wattage}W rated power
            </Text>

            {isHighConsumer && (
              <View className="bg-yellow-100 px-3 py-1 rounded-full">
                <Text className="text-yellow-700 text-xs font-medium">
                  High Consumer
                </Text>
              </View>
            )}
          </View>

          {/* Stats Row 1 */}
          <View className="flex-row gap-3 mb-3">
            <View className="flex-1 bg-white rounded-xl p-4 border border-blue-100">
              <Text className="text-gray-400 text-xs mb-1">
                Daily Usage
              </Text>
              <Text className="text-gray-900 text-lg font-semibold">
                {dailyKwh.toFixed(1)} kWh
              </Text>
            </View>

            <View className="flex-1 bg-white rounded-xl p-4 border border-blue-100">
              <Text className="text-gray-400 text-xs mb-1">
                Hours/Day
              </Text>
              <Text className="text-gray-900 text-lg font-semibold">
                {appliance.hoursPerDay} hrs
              </Text>
            </View>
          </View>

          {/* Stats Row 2 */}
          <View className="flex-row gap-3 mb-6">
            <View className="flex-1 bg-white rounded-xl p-4 border border-blue-100">
              <Text className="text-gray-400 text-xs mb-1">
                Monthly kWh
              </Text>
              <Text className="text-gray-900 text-lg font-semibold">
                {monthlyKwh.toFixed(0)} kWh
              </Text>
            </View>

            <View className="flex-1 bg-blue-900 rounded-xl p-4">
              <Text className="text-blue-100 text-xs mb-1">
                Monthly Cost
              </Text>
              <Text className="text-white text-lg font-semibold">
                ₦{monthlyCost.toLocaleString()}
              </Text>
            </View>
          </View>
        </ScrollView>

        {/* Fixed Bottom Button */}
        <View className="absolute bottom-40 left-4 right-4">
          <TouchableOpacity
            onPress={() => router.back()}
            className="bg-red-500 rounded-full py-4 items-center"
          >
            <Text className="text-white text-sm font-semibold">
              Remove Appliance
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeArea>
  );
}