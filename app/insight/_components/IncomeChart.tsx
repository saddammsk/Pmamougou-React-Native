import React from "react";
import { View, Text } from "react-native";
import { BarChart } from "react-native-svg-charts";
import { Rect } from "react-native-svg";

const chartData = [120, 200, 150, 300, 180, 250, 100];

const getBarColor = (value: number) => {
  if (value < 150) return "#D3D6E0"; 
  if (value < 250) return "#93C5FD"; 
  return "#0D8CFF";
};

interface BarsProps {
  x: (index: number) => number;
  y: (value: number) => number;
  bandwidth: number;
  data: number[];
}

const RoundedBars: React.FC<BarsProps> = ({ x, y, bandwidth, data }) => (
  <>
    {data.map((value, index) => (
      <Rect
        key={index}
        x={x(index)}
        y={y(value)}
        rx={2} 
        ry={2}
        width={bandwidth}
        height={y(0) - y(value)}
        fill={getBarColor(value)}
      />
    ))}
  </>
);

export default function IncomeChart() {
  const total = chartData.reduce((sum, v) => sum + v, 0);
  const avg = Math.round(total / chartData.length);

  return (
    <View className="bg-white rounded-2xl p-4 w-full">
      <View className="flex-row items-center justify-between mb-2">
        <Text className="text-xs text-gray-500">Income</Text>
        <Text className="text-green-600 text-xs">▲ +{avg}%</Text>
      </View>

      <Text className="text-2xl font-bold text-gray-900">€{total}</Text>

      <View className="h-20 mt-4">
        <BarChart
          style={{ flex: 1 }}
          data={chartData}
          yMin={0}
          spacingInner={0.4}
          svg={{ fill: "transparent" }} 
          contentInset={{ top: 0, bottom: 0 }}
        >
          {/* TS may complain because lib is not well-typed, so we hint it */}
          {/* @ts-expect-error children typing is too strict in lib */}
          <RoundedBars />
        </BarChart>
      </View>
    </View>
  );
}
