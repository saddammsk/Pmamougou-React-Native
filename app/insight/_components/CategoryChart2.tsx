import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { BarChart, Grid } from "react-native-svg-charts";
import { Line } from "react-native-svg";


const ranges = ["1W", "1M", "6M", "1Y", "..."];

const dataMap: Record<string, number[]> = {
  "1W": [120, 200, 150, 300, 180, 250, 100],
  "1M": [450, 100, 320, 600, 220],
  "6M": [1000, 1200, 800, 1400, 1100, 1300],
  "1Y": [2000, 2500, 1800, 2700, 3000, 2600, 2800, 3200],
  "...": [100, 200, 150],
};



export default function CategoryChart2() {
  const [selectedRange, setSelectedRange] = useState("1M");
  const chartData = dataMap[selectedRange];

  const total = chartData.reduce((sum, v) => sum + v, 0);
  const avg = Math.round(total / chartData.length);

  return (
    <View className="bg-white rounded-2xl p-4 w-full">
      <Text className="text-2xl font-bold text-gray-900">€{total}</Text>
      <Text className="text-green1 mt-1">▲ €{avg} avg. per week</Text>

      <View className="h-40 mt-4">
        <BarChart
          style={{ flex: 1 }}
          data={chartData}
          svg={{ fill: "#00A91F" }}
          spacingInner={0.4}
          yMin={0}
          contentInset={{ top: 0, bottom: 16 }}
        >
           <CustomTopLine />
        </BarChart>

        

      <View className="absolute bottom-0 left-0 right-0 flex-row justify-between px-2">
    {chartData.map((_, idx) => (
      <Text key={idx} className="text-xs text-gray-500">
        {idx * 7 + 1}-{(idx + 1) * 7}
      </Text>
    ))}
        </View>
      </View>

        <View className="flex-row gap-2 mt-4 items-center justify-between w-full">
        {ranges.map((r) => (
          <TouchableOpacity
            key={r}
            onPress={() => setSelectedRange(r)}
            className={`px-4 py-2 rounded-xl mx-1 ${
              selectedRange === r ? "bg-blue-500" : "bg-blue4"
            }`}
          >
            <Text
              className={`font-neulis-medium ${
                selectedRange === r ? "text-white" : "text-gray-600"
              }`}
            >
              {r}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}



const CustomTopLine = ({ color = "#d1d5db" }) => (
  <Line
    x1="0"
    x2="100%"
    y1="0"
    y2="0"
    stroke={color}
    strokeWidth="1"
    strokeDasharray="4 4" 
  />
);