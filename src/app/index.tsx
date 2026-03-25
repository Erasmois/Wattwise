import AsyncStorage from "@react-native-async-storage/async-storage";
import { Redirect } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";

export default function Index() {
  const [isReady, setIsReady] = useState(false);
  const [destination, setDestination] = useState<string | null>(null);

  useEffect(() => {
    checkInitialRoute();
  }, []);

  const checkInitialRoute = async () => {
    try {
      // const hasSeenOnboarding = await AsyncStorage.getItem("hasSeenOnboarding");
      const token = await AsyncStorage.getItem("authToken");

      if (token) {
        // User is authenticated → go to app
        setDestination("/(app)/(home)");
      } 
      // TODO: Uncomment this later to skip onboarding for returning users
      // else if (hasSeenOnboarding === "true") {
      //   // Seen onboarding but not logged in → go to auth
      //   setDestination("/(auth)/welcome");
      // } 
      else {
        // Always show splash → onboarding flow (for now)
        setDestination("/(onboarding)/splash");
      }
    } catch (error) {
      console.error("Error checking initial route:", error);
      // Fallback to onboarding
      setDestination("/(onboarding)/splash");
    } finally {
      setIsReady(true);
    }
  };

  if (!isReady || !destination) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return <Redirect href={destination as any} />;
}