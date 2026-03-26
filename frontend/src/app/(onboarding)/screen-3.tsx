import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";

export default function Screen3() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleGoToDashboard = async () => {
    if (isLoading) return;
    setIsLoading(true);

    try {
      // Mark onboarding as completed
      await AsyncStorage.setItem("hasSeenOnboarding", "true");

      // Go straight to home
      router.replace("/(app)/(home)");
    } catch (error) {
      console.error("Failed to mark onboarding complete:", error);
      // On error, try going to home anyway
      router.replace("/(app)/(home)");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-[#F9FAFB] px-6 pt-14">
      <View className="flex-1 items-center justify-center">
        <View className="relative mb-10">
          <View className="w-[140px] h-[140px] rounded-[28px] bg-[#183B7A] items-center justify-center shadow-lg">
            <Ionicons name="flash" size={64} color="#ffffff" />
          </View>
          <View className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-[#22C55E] items-center justify-center border-2 border-white">
            <Ionicons name="checkmark" size={18} color="#ffffff" />
          </View>
        </View>
        <Text className="text-[22px] font-semibold text-[#111827] text-center mb-3">
          You're all set!
        </Text>
        <Text className="text-[14px] text-gray-500 text-center leading-6 px-6">
          Manage your energy consumption, recharge remotely and track appliance
          usage with ease
        </Text>
      </View>

      <View className="pb-10">
        <TouchableOpacity
          onPress={handleGoToDashboard}
          disabled={isLoading}
          activeOpacity={0.8}
          className="h-[54px] bg-[#183B7A] rounded-full items-center justify-center"
        >
          {isLoading ? (
            <ActivityIndicator color="#ffffff" />
          ) : (
            <Text className="text-white text-[15px] font-medium">
              Get Started
            </Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}
