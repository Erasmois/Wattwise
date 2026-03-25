import { storage } from "@/utils/storage";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const DISCOS = [
  "Abuja DISCO (AEDC)",
  "Benin DISCO (BEDC)",
  "Eko DISCO (EKEDC)",
  "Enugu DISCO (EEDC)",
  "Ibadan DISCO (IBEDC)",
  "Ikeja DISCO (IKEDC)",
  "Jos DISCO (JEDC)",
  "Kaduna DISCO (KAEDCO)",
  "Kano DISCO (KEDCO)",
  "Port Harcourt DISCO (PHEDC)",
  "Yola DISCO (YEDC)",
];

export default function Slide3() {
  const router = useRouter();

  const [meterNumber, setMeterNumber] = useState("");
  const [selectedDisco, setSelectedDisco] = useState("");
  const [showDiscoList, setShowDiscoList] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const canProceed = meterNumber.length >= 11 && selectedDisco !== "";

  const handleContinue = async () => {
    if (!canProceed || isLoading) return;

    setIsLoading(true);

    try {
      await storage.saveMeterDetails(meterNumber, selectedDisco);

      console.log("[WattWise] Routing to /(onboarding)/screen-1");

      // ✅ Go to your screen-1 inside onboarding
      router.replace("/(onboarding)/screen-1");
    } catch (error) {
      console.error("[WattWise] Failed to proceed:", error);
    } finally {
      setIsLoading(false);
    }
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

      {/* HEADER */}
      <View className="items-center mb-10">
        <Text className="text-[18px] font-semibold text-[#111827] mb-2">
          Connect Your Meter
        </Text>
        <Text className="text-[13px] text-gray-500 text-center leading-5 px-4">
          This ties your app to your meter to provide real time data and remote
          recharging
        </Text>
      </View>

      {/* DISCO */}
      <Text className="text-[13px] text-gray-600 mb-2">Disco</Text>

      <TouchableOpacity
        onPress={() => setShowDiscoList(!showDiscoList)}
        className="h-[52px] border border-gray-200 rounded-xl px-4 flex-row items-center justify-between mb-4 bg-white"
      >
        <Text
          className={`text-[14px] ${selectedDisco ? "text-[#111827]" : "text-gray-400"}`}
        >
          {selectedDisco || "Select your Disco"}
        </Text>
        <Ionicons
          name={showDiscoList ? "chevron-up" : "chevron-down"}
          size={18}
          color="#6B7280"
        />
      </TouchableOpacity>

      {/* DROPDOWN */}
      {showDiscoList && (
        <ScrollView
          className="bg-white border border-gray-200 rounded-xl mb-4 max-h-44"
          keyboardShouldPersistTaps="handled"
        >
          {DISCOS.map((disco) => (
            <TouchableOpacity
              key={disco}
              className="px-4 py-3 border-b border-gray-100"
              onPress={() => {
                setSelectedDisco(disco);
                setShowDiscoList(false);
              }}
            >
              <Text className="text-[13px] text-gray-700">{disco}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      {/* METER NUMBER */}
      <Text className="text-[13px] text-gray-600 mb-2">Meter Number</Text>

      <TextInput
        className="h-[52px] border border-gray-200 rounded-xl px-4 text-[14px] text-[#111827] bg-white mb-8"
        placeholder="Enter meter number"
        placeholderTextColor="#9CA3AF"
        keyboardType="number-pad"
        value={meterNumber}
        onChangeText={setMeterNumber}
        maxLength={13}
        returnKeyType="done"
      />

      {/* BUTTON */}
      <TouchableOpacity
        onPress={handleContinue}
        disabled={!canProceed || isLoading}
        activeOpacity={0.8}
        className={`h-[54px] rounded-full items-center justify-center ${
          canProceed && !isLoading ? "bg-[#183B7A]" : "bg-[#183B7A]/40"
        }`}
      >
        {isLoading ? (
          <ActivityIndicator color="#ffffff" />
        ) : (
          <Text className="text-white text-[15px] font-medium">Continue</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}
