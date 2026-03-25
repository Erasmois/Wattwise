import { View, StatusBar } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface SafeAreaProps {
  children: React.ReactNode;
  className?: string;
}

export default function SafeArea({ children, className = "" }: SafeAreaProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className={`flex-1 bg-[#0A1628] ${className}`}
      style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}
    >
      <StatusBar barStyle="light-content" backgroundColor="#0A1628" />
      {children}
    </View>
  );
}