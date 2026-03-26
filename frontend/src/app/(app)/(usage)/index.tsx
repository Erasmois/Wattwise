import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Modal,
  Pressable,
  Platform,
} from "react-native";
import SafeArea from "@/components/layout/SafeArea";
import { Ionicons } from "@expo/vector-icons";
import DateTimePicker, { DateTimePickerEvent } from "@react-native-community/datetimepicker";

const DAYS = ["Mon", "Tue", "Wed", "Thur", "Fri", "Sat", "Sun"];

type FilterType = "today" | "week" | "month" | "custom";

export default function Usage() {
  const [filter, setFilter] = useState<FilterType>("today");
  const [showDropdown, setShowDropdown] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const getLabel = () => {
    if (filter === "today") return "Today";
    if (filter === "week") return "This Week";
    if (filter === "month") return "This Month";
    return selectedDate.toDateString();
  };

  const handleSelect = (type: FilterType) => {
    setShowDropdown(false);

    if (type === "custom") {
      setShowDatePicker(true);
    } else {
      setFilter(type);
    }
  };

  return (
    <SafeArea>
      <ScrollView
        className="flex-1 bg-gray-100"
        contentContainerStyle={{ padding: 16 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="flex-row justify-between items-center mb-4">
          <View>
            <Text className="text-lg font-semibold text-gray-900">
              Usage
            </Text>
            <Text className="text-xs text-gray-400">
              Your consumption history here
            </Text>
          </View>

          {/* Dropdown Trigger */}
          <TouchableOpacity
            onPress={() => setShowDropdown(true)}
            className="border border-gray-300 px-3 py-1 rounded-full flex-row items-center"
          >
            <Text className="text-xs text-gray-700 mr-1">
              {getLabel()}
            </Text>
            <Ionicons name="chevron-down" size={14} color="#555" />
          </TouchableOpacity>
        </View>

        {/* Dropdown Modal */}
        <Modal transparent visible={showDropdown} animationType="fade">
          <Pressable
            className="flex-1 bg-black/20 justify-center items-center"
            onPress={() => setShowDropdown(false)}
          >
            <View className="bg-white rounded-xl w-56 p-3">
              {[
                { label: "Today", value: "today" },
                { label: "This Week", value: "week" },
                { label: "This Month", value: "month" },
                { label: "Pick a Date", value: "custom" },
              ].map((item) => (
                <TouchableOpacity
                  key={item.value}
                  onPress={() => handleSelect(item.value as FilterType)}
                  className="py-2"
                >
                  <Text className="text-gray-800 text-sm">
                    {item.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </Pressable>
        </Modal>

        {/* Date Picker */}
        {showDatePicker && (
          <DateTimePicker
            value={selectedDate}
            mode="date"
            display={Platform.OS === "ios" ? "inline" : "default"}
            onChange={(_event: DateTimePickerEvent, date?: Date) => {
              setShowDatePicker(false);
              if (date) {
                setSelectedDate(date);
                setFilter("custom");
              }
            }}
          />
        )}

        {/* Chart */}
        <View className="flex-row justify-between items-end mb-6">
          {DAYS.map((day) => {
            const isActive = day === "Tue";

            return (
              <View key={day} className="items-center">
                {isActive && (
                  <View className="bg-blue-600 px-2 py-1 rounded-md mb-1">
                    <Text className="text-white text-[10px]">
                      2.50kWh
                    </Text>
                  </View>
                )}

                <View className="w-6 h-28 bg-gray-300 rounded-full justify-end">
                  <View
                    className={`w-6 rounded-full ${
                      isActive ? "bg-blue-700 h-20" : "bg-gray-300 h-full"
                    }`}
                  />
                </View>

                <Text
                  className={`text-[10px] mt-1 ${
                    isActive
                      ? "text-blue-700 font-semibold"
                      : "text-gray-400"
                  }`}
                >
                  {day}
                </Text>
              </View>
            );
          })}
        </View>

        {/* Summary Card */}
        <View className="bg-blue-900 rounded-2xl px-6 py-5 flex-row justify-between mb-6">
          <View>
            <Text className="text-gray-300 text-xs">Today</Text>
            <Text className="text-white text-lg font-semibold">
              2.50 kWh
            </Text>
          </View>

          <View className="border-l border-blue-700 mx-4" />

          <View>
            <Text className="text-gray-300 text-xs">This Week</Text>
            <Text className="text-white text-lg font-semibold">
              12.23 kWh
            </Text>
          </View>
        </View>

        {/* Detailed Usage */}
        <Text className="text-gray-700 font-semibold mb-3">
          Detailed Usage
        </Text>

        <View className="bg-white rounded-2xl p-4">
          {[
            { name: "Air Conditioner", icon: "air" },
            { name: "Refrigerator", icon: "cube-outline" },
            { name: "Bulb", icon: "bulb-outline" },
            { name: "Others", icon: "tv-outline" },
          ].map((item, index) => (
            <TouchableOpacity
              key={index}
              className="flex-row items-center justify-between py-3 border-b border-gray-100"
            >
              <View className="flex-row items-center">
                <View className="w-10 h-10 bg-blue-100 rounded-xl items-center justify-center mr-3">
                  <Ionicons
                    name={item.icon as any}
                    size={18}
                    color="#1D4ED8"
                  />
                </View>

                <Text className="text-gray-800 text-sm">
                  {item.name}
                </Text>
              </View>

              <View className="items-end flex-row">
                <View className="mr-2">
                  <Text className="text-gray-900 text-sm font-medium">
                    2.50 kWh
                  </Text>
                  <Text className="text-gray-400 text-[10px]">
                    3h 20m
                  </Text>
                </View>

                <Ionicons
                  name="chevron-forward"
                  size={16}
                  color="#999"
                />
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeArea>
  );
}