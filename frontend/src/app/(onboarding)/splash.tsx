import { useRouter } from "expo-router";
import { useEffect } from "react";
import { Image, View } from "react-native";

export default function Splash() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      // After splash, move to first onboarding slide
      router.replace("/(onboarding)/slide-2");
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View className="flex-1 bg-[#183B7A] items-center justify-center">
      <Image
        source={require("@/assets/images/wattwiselogo.png")}
        resizeMode="contain"
      />
    </View>
  );
}