import { View, Text, TouchableOpacity, Image, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import { storage } from "@/utils/storage";

export default function Slide2() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleGetStarted = async () => {
    router.push("/(onboarding)/slide-3");
  };

  return (
    <View className="flex-1 bg-[#F8F9FB] justify-between px-6 pt-16 pb-10">

      {/* PHONE MOCKUP */}
      <View className="items-center">
        <Image
          source={require("@/assets/images/onboarding-phone.png")}
          className="w-[420px] h-[520px]"
          resizeMode="contain"
        />
      </View>

      {/* CONTENT */}
      <View className="items-center px-4">
        {/* INDICATOR (2 dots) */}
        <View className="flex-row gap-2 mb-6">
          <View className="w-2 h-2 rounded-full bg-gray-300" />
          <View className="w-6 h-2 rounded-full bg-[#183B7A]" />
        </View>

        {/* TITLE */}
        <Text className="text-[20px] font-semibold text-[#111827] text-center mb-3">
          Understand what consumes your power
        </Text>

        {/* SUBTEXT */}
        <Text className="text-[14px] text-gray-500 text-center leading-6 mb-8">
          Monitor how appliances contribute to daily usage and spot what's
          driving your consumption.
        </Text>

        {/* BUTTON */}
        <TouchableOpacity
          onPress={handleGetStarted}
          disabled={isLoading}
          activeOpacity={0.8}
          className="w-full bg-[#183B7A] py-4 rounded-full items-center"
        >
          {isLoading ? (
            <ActivityIndicator color="#ffffff" />
          ) : (
            <Text className="text-white font-semibold text-base">
              Get Started
            </Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}