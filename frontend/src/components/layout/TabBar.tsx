// This is a reference component — the actual tab bar is configured in (app)/_layout.tsx
// Use this if you ever need a custom tab bar renderer

import { View, TouchableOpacity, Text } from "react-native";

interface Tab {
  name: string;
  icon: string;
  label: string;
}

interface TabBarProps {
  tabs: Tab[];
  activeTab: string;
  onTabPress: (name: string) => void;
}

export default function TabBar({ tabs, activeTab, onTabPress }: TabBarProps) {
  return (
    <View className="flex-row bg-[#0A1628] border-t border-blue-900 h-16">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.name;
        return (
          <TouchableOpacity
            key={tab.name}
            className="flex-1 items-center justify-center gap-1"
            onPress={() => onTabPress(tab.name)}
          >
            <Text style={{ fontSize: 20, opacity: isActive ? 1 : 0.4 }}>{tab.icon}</Text>
            <Text
              className={`text-xs font-semibold ${
                isActive ? "text-blue-500" : "text-blue-800"
              }`}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}