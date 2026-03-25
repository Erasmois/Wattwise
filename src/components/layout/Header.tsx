import { View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

interface HeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  rightIcon?: string;
  onRightPress?: () => void;
}

export default function Header({
  title,
  subtitle,
  showBack = false,
  rightIcon,
  onRightPress,
}: HeaderProps) {
  const router = useRouter();

  return (
    <View className="flex-row items-center justify-between pt-14 pb-4 px-6 bg-[#0A1628]">
      {/* Left */}
      <View className="flex-row items-center gap-3 flex-1">
        {showBack && (
          <TouchableOpacity onPress={() => router.back()} className="mr-2">
            <Text className="text-blue-400 text-xl">←</Text>
          </TouchableOpacity>
        )}
        <View>
          <Text className="text-white text-xl font-bold">{title}</Text>
          {subtitle && <Text className="text-blue-300 text-xs mt-0.5">{subtitle}</Text>}
        </View>
      </View>

      {/* Right */}
      {rightIcon && (
        <TouchableOpacity
          onPress={onRightPress}
          className="w-10 h-10 rounded-full bg-blue-900 border border-blue-700 items-center justify-center"
        >
          <Text className="text-lg">{rightIcon}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}