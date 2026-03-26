import { View, Text, TouchableOpacity, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function Screen2() {
  const router = useRouter();

  const handleEnable = () => {
    // TODO: expo-notifications
    // await Notifications.requestPermissionsAsync()
    router.push("/(onboarding)/screen-3");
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
        <View className="w-[140px] h-[140px] rounded-full bg-[#183B7A] items-center justify-center mb-10 shadow-lg">
          <Ionicons name="notifications" size={64} color="#ffffff" />
        </View>

        <Text className="text-[22px] font-semibold text-[#111827] text-center mb-3">
          Stay ahead with{"\n"}Real-Time updates
        </Text>
        <Text className="text-[14px] text-gray-500 text-center leading-6 px-6">
          Get notified when your balance runs low or usage spikes, so you can
          manage energy proactively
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
            Push Notifications
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.push("/(onboarding)/screen-3")}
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