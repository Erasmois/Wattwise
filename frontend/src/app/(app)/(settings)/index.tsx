import {
  View,
  Text,
  ScrollView,
  Switch,
  TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import SafeArea from "@/components/layout/SafeArea";
import { Ionicons } from "@expo/vector-icons";

interface SettingRowProps {
  label: string;
  subtitle?: string;
  value?: boolean;
  onToggle?: (v: boolean) => void;
  type?: "toggle" | "arrow";
  onPress?: () => void;
  danger?: boolean;
}

const SettingRow = ({
  label,
  subtitle,
  value,
  onToggle,
  type = "toggle",
  onPress,
  danger = false,
}: SettingRowProps) => (
  <TouchableOpacity
    activeOpacity={type === "arrow" ? 0.7 : 1}
    onPress={type === "arrow" ? onPress : undefined}
    className="bg-white rounded-xl p-4 flex-row items-center justify-between mb-3 border border-blue-100"
  >
    <View className="flex-1">
      <Text
        className={`text-sm font-medium ${
          danger ? "text-red-500" : "text-gray-900"
        }`}
      >
        {label}
      </Text>
      {subtitle && (
        <Text className="text-gray-400 text-xs mt-1">{subtitle}</Text>
      )}
    </View>

    {type === "toggle" && (
      <Switch
        value={value}
        onValueChange={onToggle}
        trackColor={{ false: "#E5E7EB", true: "#3B82F6" }}
        thumbColor="#ffffff"
      />
    )}

    {type === "arrow" && (
      <Ionicons
        name="chevron-forward"
        size={18}
        color={danger ? "#EF4444" : "#9CA3AF"}
      />
    )}
  </TouchableOpacity>
);

export default function Settings() {
  const router = useRouter();
  const [notifications, setNotifications] = useState(true);
  const [lowUnitAlert, setLowUnitAlert] = useState(true);

  return (
    <SafeArea>
      <View className="flex-1 bg-gray-100 px-4">
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 40 }}
        >
          {/* Header */}
          <View className="mt-2 mb-6">
            <Text className="text-lg font-semibold text-gray-900">
              Settings
            </Text>
            <Text className="text-xs text-gray-400">
              Manage your preferences
            </Text>
          </View>

          {/* Profile / Meter Card */}
          <View className="bg-white rounded-2xl p-5 mb-6 border border-blue-100">
            <View className="flex-row items-center mb-3">
              <View className="w-12 h-12 rounded-xl bg-blue-100 items-center justify-center mr-3">
                <Ionicons name="flash" size={20} color="#1D4ED8" />
              </View>

              <View className="flex-1">
                <Text className="text-gray-900 font-semibold text-sm">
                  WattWise User
                </Text>
                <Text className="text-gray-400 text-xs">
                  Meter: 12345678901
                </Text>
              </View>

              <View className="bg-green-100 px-2 py-1 rounded-full">
                <Text className="text-green-600 text-[10px] font-medium">
                  Active
                </Text>
              </View>
            </View>

            <View className="border-t border-gray-100 pt-3">
              <Text className="text-gray-400 text-xs">
                DISCO: Ikeja DISCO (IKEDC)
              </Text>
            </View>
          </View>

          {/* Notifications */}
          <Text className="text-gray-500 text-xs font-semibold mb-2">
            Notifications
          </Text>

          <SettingRow
            label="Push Notifications"
            subtitle="Receive alerts and updates"
            value={notifications}
            onToggle={setNotifications}
          />

          <SettingRow
            label="Low Unit Alert"
            subtitle="Alert when units drop below 5 kWh"
            value={lowUnitAlert}
            onToggle={setLowUnitAlert}
          />

          {/* Account */}
          <Text className="text-gray-500 text-xs font-semibold mt-4 mb-2">
            Account
          </Text>

          <SettingRow
            label="Change Meter / DISCO"
            subtitle="Update your meter or provider"
            type="arrow"
            onPress={() => router.push("/(auth)/welcome")}
          />

          <SettingRow
            label="Privacy Policy"
            type="arrow"
            onPress={() => {}}
          />

          <SettingRow
            label="Terms of Service"
            type="arrow"
            onPress={() => {}}
          />

          <SettingRow
            label="About WattWise"
            subtitle="Version 1.0.0"
            type="arrow"
            onPress={() => {}}
          />

          {/* Danger Zone */}
          <Text className="text-gray-500 text-xs font-semibold mt-4 mb-2">
            Danger Zone
          </Text>

          <SettingRow
            label="Clear All Data"
            subtitle="Removes all local app data"
            type="arrow"
            danger
            onPress={() => {}}
          />

          {/* Logout Button */}
          <TouchableOpacity
            onPress={() => router.replace("/(auth)/welcome")}
            className="bg-red-500 rounded-full py-4 items-center mt-4"
          >
            <Text className="text-white text-sm font-semibold">
              Log Out
            </Text>
          </TouchableOpacity>

          {/* Footer */}
          <Text className="text-gray-400 text-xs text-center mt-6">
            WattWise v1.0.0 · Made in Nigeria 🇳🇬
          </Text>
        </ScrollView>
      </View>
    </SafeArea>
  );
}