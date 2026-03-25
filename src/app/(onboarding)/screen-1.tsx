import { View, Text, TouchableOpacity, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function Screen1() {
  const router = useRouter();

  const handleEnable = () => {
    // TODO: expo-local-authentication
    // await LocalAuthentication.authenticateAsync({ ... })
    router.push("/(onboarding)/screen-2");
  };

  return (
    <View className="flex-1 bg-[#F9FAFB] px-6 pt-14">

      {/* BACK */}
      <Pressable
        onPress={() => router.back()}
        className="w-10 h-10 rounded-full items-center justify-center mb-6"
      >
        <Ionicons name="arrow-back" size={20} color="#1F2937" />
      </Pressable>

      {/* ILLUSTRATION */}
      <View className="flex-1 items-center justify-center">
        {/* Hexagon shield with lock */}
        <View className="relative mb-10">
          <View className="w-[140px] h-[140px] rounded-[28px] bg-[#183B7A] items-center justify-center shadow-lg"
            style={{ transform: [{ rotate: "0deg" }] }}
          >
            <Ionicons name="lock-closed" size={56} color="#ffffff" />
          </View>
          {/* Fingerprint badge */}
          <View className="absolute -bottom-2 -right-3 w-10 h-10 rounded-full bg-white border border-gray-200 items-center justify-center shadow-sm">
            <Ionicons name="finger-print" size={20} color="#183B7A" />
          </View>
          {/* Face badge */}
          <View className="absolute -bottom-2 -left-3 w-10 h-10 rounded-full bg-white border border-gray-200 items-center justify-center shadow-sm">
            <Ionicons name="happy-outline" size={20} color="#183B7A" />
          </View>
        </View>

        <Text className="text-[22px] font-semibold text-[#111827] text-center mb-3">
          Secure your app
        </Text>
        <Text className="text-[14px] text-gray-500 text-center leading-6 px-6">
          Add an extra layer of protection using the same lock you already use
          on your phone
        </Text>
      </View>

      {/* ACTIONS */}
      <View className="pb-10 gap-y-3">
        <TouchableOpacity
          onPress={handleEnable}
          activeOpacity={0.8}
          className="h-[54px] bg-[#183B7A] rounded-full items-center justify-center"
        >
          <Text className="text-white text-[15px] font-medium">
            Enable App Lock / Biometrics
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.push("/(onboarding)/screen-2")}
          activeOpacity={0.7}
        >
          <Text className="text-center text-[14px] text-gray-500 py-2">
            Maybe later
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}