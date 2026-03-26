import { View, Text, TouchableOpacity, TextInput } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import SafeArea from "../../../components/layout/SafeArea";
import { Ionicons } from "@expo/vector-icons";

export default function Recharge() {
  const router = useRouter();
  const [token, setToken] = useState("");

  // Format into groups of 4
  const formatToken = (value: string) => {
    return value
      .replace(/\D/g, "") // numbers only
      .slice(0, 20) // max 20
      .replace(/(.{4})/g, "$1 ")
      .trim();
  };

  const rawToken = token.replace(/\s/g, "");

  const handleChange = (value: string) => {
    const cleaned = value.replace(/\D/g, "").slice(0, 20);
    setToken(formatToken(cleaned));
  };

  const handleKeyPress = (num: string) => {
    if (rawToken.length >= 20) return;
    const newValue = rawToken + num;
    setToken(formatToken(newValue));
  };

  const handleDelete = () => {
    const newValue = rawToken.slice(0, -1);
    setToken(formatToken(newValue));
  };

  const handleSubmit = () => {
    if (rawToken.length !== 20) return;
    // TODO: API call
    router.back();
  };

  return (
    <SafeArea>
      <View className="flex-1 bg-[#F4F5F7] px-5">
        {/* Header */}
        <View className="flex-row items-center mb-6">
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={22} color="#111" />
          </TouchableOpacity>
        </View>

        {/* Title */}
        <View className="items-center mb-8">
          <Text className="text-lg font-semibold text-gray-800">
            Enter Prepaid Token
          </Text>
          <Text className="text-sm text-gray-500">
            Enter 20-digit token from your voucher
          </Text>
        </View>

        {/* Input */}
        <View className="mb-2">
          <TextInput
            value={token}
            onChangeText={handleChange}
            keyboardType="numeric"
            placeholder="**** **** **** ****"
            className="border-2 border-blue-800 rounded-lg px-4 py-4 text-center text-lg tracking-widest text-gray-800 bg-white"
          />
          <Text className="text-center text-xs text-blue-700 mt-2">
            {rawToken.length}/20
          </Text>
        </View>

        {/* Button */}
        <TouchableOpacity
          onPress={handleSubmit}
          disabled={rawToken.length !== 20}
          className={`mt-6 rounded-full py-4 items-center ${
            rawToken.length === 20 ? "bg-[#173B7A]" : "bg-gray-300"
          }`}
        >
          <Text className="text-white font-semibold">
            Recharge Meter
          </Text>
        </TouchableOpacity>

        {/* Keypad */}
        <View className="mt-10">
          {[
            ["1", "2", "3"],
            ["4", "5", "6"],
            ["7", "8", "9"],
          ].map((row, i) => (
            <View
              key={i}
              className="flex-row justify-between mb-4"
            >
              {row.map((num) => (
                <TouchableOpacity
                  key={num}
                  onPress={() => handleKeyPress(num)}
                  className="w-[30%] bg-white border border-gray-300 rounded-xl py-5 items-center"
                >
                  <Text className="text-lg font-semibold text-gray-800">
                    {num}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          ))}

          {/* Last row */}
          <View className="flex-row justify-between">
            <TouchableOpacity
              onPress={() => setToken("")}
              className="w-[30%] bg-white border border-gray-300 rounded-xl py-5 items-center"
            >
              <Text className="text-sm text-blue-800">Clear</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => handleKeyPress("0")}
              className="w-[30%] bg-white border border-gray-300 rounded-xl py-5 items-center"
            >
              <Text className="text-lg font-semibold">0</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleDelete}
              className="w-[30%] bg-white border border-gray-300 rounded-xl py-5 items-center"
            >
              <Ionicons name="backspace-outline" size={20} color="#333" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeArea>
  );
}