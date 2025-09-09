import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { LineChart, Grid } from "react-native-svg-charts";
import * as shape from "d3-shape";

const timeframes = [
  { id: "1H", label: "1H" },
  { id: "1D", label: "1D" },
  { id: "1W", label: "1W" },
  { id: "1M", label: "1M" },
  { id: "1Y", label: "1Y" },
  { id: "ALL", label: "All" },
];

const chartDataSets: Record<string, number[]> = {
  "1H": [20, 30, 25, 40, 45, 42, 50],
  "1D": [30, 20, 25, 15, 35, 40, 32],
  "1W": [10, 15, 20, 30, 25, 35, 40],
  "1M": [5, 15, 10, 25, 20, 40, 50],
  "1Y": [10, 20, 15, 25, 30, 45, 60],
  ALL: [10, 20, 15, 25, 30, 45, 60, 55, 70],
};

const PriceChart = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState("1H");

  const data = chartDataSets[selectedTimeframe];

  return (
    <View className="bg-white rounded-2xl p-4">
      <View className="flex-row justify-between items-center mb-3">
        <Text className="text-base font-neulis-semibold text-gray-600">Price</Text>
        <Text className="text-sm font-neulis-semibold text-green-600">
          +$5.16 (+1.23%)
        </Text>
      </View>

      <Text className="text-2xl font-neulis-medium text-primary mb-4">€1,555.68</Text>

      <View style={{ width: "110%" }} className="h-32 -left-5 mb-6">
        <LineChart
          style={{ flex: 1 }}
          data={data}
          svg={{ stroke: "#2684FF", strokeWidth: 1 }}
          contentInset={{ top: 10, bottom: 10 }}
          curve={shape.curveMonotoneX}
        >
          <Grid svg={{ stroke: "transparent" }} />
        </LineChart>
      </View>

      <View className="flex-row gap-2 max-w-[300px] mx-auto">
        {timeframes.map((timeframe) => (
          <TouchableOpacity
            key={timeframe.id}
            className={`rounded-xl px-4 py-2 flex-1 items-center ${
              selectedTimeframe === timeframe.id
                ? "bg-primary"
                : "bg-blue-100"
            }`}
            onPress={() => setSelectedTimeframe(timeframe.id)}
          >
            <Text
              className={`text-sm font-neulis-medium ${
                selectedTimeframe === timeframe.id
                  ? "text-white"
                  : "text-gray-500"
              }`}
            >
              {timeframe.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default PriceChart;
