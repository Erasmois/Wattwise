import { ScrollView, View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import SafeArea from "../../../components/layout/SafeArea";
import { Ionicons } from "@expo/vector-icons";

export default function Home() {
  const router = useRouter();

  return (
    <SafeArea>
      <ScrollView
        className="flex-1 bg-[#F7F8FA]"
        contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="flex-row items-center justify-between mb-6">
          <View className="flex-row items-center gap-3">
            <View className="w-10 h-10 rounded-full bg-gray-300" />
            <Text className="text-base font-semibold text-gray-800">
              John Doe
            </Text>
          </View>
          <Ionicons name="notifications-outline" size={22} color="#111" />
        </View>

        {/* Provider */}
        <Text className="text-center text-gray-400 text-xs mb-2">
          DISCO - PHCN
        </Text>

        {/* Balance Card */}
        <View className="bg-[#0B3C8A] rounded-2xl px-5 py-6 mb-6 relative">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-gray-200 text-xs">
              Meter ID: 4721-8596-3742-0
            </Text>
            <View className="bg-green-500 px-2 py-1 rounded-full">
              <Text className="text-white text-xs">Active</Text>
            </View>
          </View>

          <Text className="text-gray-300 text-sm mb-1">Unit Balance</Text>
          <Text className="text-white text-3xl font-bold">
            145.50 <Text className="text-base font-medium">kWh</Text>
          </Text>

          {/* Recharge Button */}
          <TouchableOpacity
            onPress={() => router.push("/(app)/(home)/recharge")}
            className="absolute bottom-[-18px] self-center bg-[#1E4ED8] px-6 py-3 rounded-full shadow"
          >
            <Text className="text-white font-semibold">Recharge</Text>
          </TouchableOpacity>
        </View>

        {/* Alert Card */}
        <View className="bg-[#F1F3F5] rounded-xl p-4 flex-row items-center gap-3 mb-6">
          <Ionicons name="flash-outline" size={20} color="#1E4ED8" />
          <View>
            <Text className="text-sm font-semibold text-gray-800">
              Unusual spike today
            </Text>
            <Text className="text-xs text-gray-500">
              Turn off unused appliances to save energy.
            </Text>
          </View>
        </View>

        {/* Recent Recharge */}
        <View className="mb-6">
          <View className="flex-row justify-between mb-3">
            <Text className="text-sm font-semibold text-gray-800">
              Recent Recharge
            </Text>
            <Text className="text-xs text-blue-600">See History</Text>
          </View>

          <View className="flex-row justify-between items-center bg-white rounded-xl p-4">
            <View>
              <Text className="text-sm text-gray-700">20 Jun, 2025</Text>
              <Text className="text-xs text-gray-400">8:15pm</Text>
            </View>
            <Text className="text-sm font-semibold text-gray-800">
              145.50 kWh
            </Text>
          </View>
        </View>

        {/* Energy Usage */}
        <View>
          <View className="flex-row justify-between mb-3">
            <Text className="text-sm font-semibold text-gray-800">
              Energy Usage
            </Text>
            <Text className="text-xs text-blue-600">View all</Text>
          </View>

          {/* Item 1 */}
          <View className="bg-white rounded-xl p-4 flex-row justify-between items-center mb-3">
            <View className="flex-row items-center gap-3">
              <View className="w-8 h-8 bg-gray-200 rounded-md" />
              <Text className="text-sm text-gray-700">Air Conditioner</Text>
            </View>
            <View className="items-end">
              <Text className="text-sm font-semibold">2.50 kWh</Text>
              <Text className="text-xs text-gray-400">3h 20m</Text>
            </View>
          </View>

          {/* Item 2 */}
          <View className="bg-white rounded-xl p-4 flex-row justify-between items-center">
            <View className="flex-row items-center gap-3">
              <View className="w-8 h-8 bg-gray-200 rounded-md" />
              <Text className="text-sm text-gray-700">Deep Freezer</Text>
            </View>
            <View className="items-end">
              <Text className="text-sm font-semibold">0.06 kWh</Text>
              <Text className="text-xs text-gray-400">13h 5m</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeArea>
  );
}