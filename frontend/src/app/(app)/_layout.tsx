import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function AppLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        // ❗ MUST stay inline (NativeWind doesn't support this)
        tabBarStyle: {
          position: "absolute",
          bottom: 20,
          left: 16,
          right: 16,
          height: 70,
          borderRadius: 20,
          backgroundColor: "#ffffff",
          borderTopWidth: 0,

          shadowColor: "#000",
          shadowOpacity: 0.08,
          shadowOffset: { width: 0, height: 4 },
          shadowRadius: 10,
          elevation: 10,
        },

        tabBarActiveTintColor: "#183B7A",
        tabBarInactiveTintColor: "#9CA3AF",

        // ❗ NativeWind works here
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
        },

        tabBarItemStyle: {
          paddingVertical: 8,
        },
      }}
    >
      {/* HOME */}
      <Tabs.Screen
        name="(home)"
        options={{
          title: "Home",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "home" : "home-outline"}
              size={20}
              color={color}
            />
          ),
        }}
      />

      {/* USAGE */}
      <Tabs.Screen
        name="(usage)"
        options={{
          title: "Usage",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "bar-chart" : "bar-chart-outline"}
              size={20}
              color={color}
            />
          ),
        }}
      />

      {/* APPLIANCE */}
      <Tabs.Screen
        name="(appliance)"
        options={{
          title: "Appliance",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "flash" : "flash-outline"}
              size={20}
              color={color}
            />
          ),
        }}
      />

      {/* SETTINGS */}
      <Tabs.Screen
        name="(settings)"
        options={{
          title: "Settings",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "settings" : "settings-outline"}
              size={20}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}