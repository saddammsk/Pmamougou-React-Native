import React, { useState } from "react";
import { View, Text } from "react-native";
import { PieChart } from "react-native-svg-charts";

type Segment = {
  label: string;
  value: number;
  color: string;
};

type Props = {
  data: Segment[];
  size?: number;
  strokeWidth?: number;
  showCenter?: boolean;
};

const CategoryChart: React.FC<Props> = ({
  data,
  size = 220,
  strokeWidth = 24,
  showCenter = true,
}) => {
  const [selected, setSelected] = useState<number | null>(null);

  const total = data.reduce((s, d) => s + d.value, 0);
  const centerValue = selected == null ? total : data[selected]?.value ?? 0;
  const centerPct =
    total > 0 && selected != null
      ? Math.round(((data[selected].value / total) * 100) * 10) / 10
      : null;

  const chartData = data.map((d, idx) => ({
    key: `${d.label}-${idx}`,
    value: d.value,
    svg: {
      fill: d.color,
      onPress: () => setSelected(idx),
    },
    arc: {
      outerRadius: "100%",
      innerRadius: `${100 - (strokeWidth / (size / 2)) * 100}%`,
    },
  }));

  return (
    <View className="items-center">
      <View style={{ width: size, height: size }}>
        <PieChart
          style={{ height: size, width: size }}
          outerRadius="100%"
          innerRadius={`${100 - (strokeWidth / (size / 2)) * 100}%`}
          data={chartData}
        />

        {showCenter && (
          <View className="absolute inset-0 -z-[1] justify-center items-center">
            <Text className="text-sm font-neulis text-gray2 text-center">Spent</Text>
            <Text className="text-[32px] font-bold text-gray-900">
              €{centerValue}
            </Text>
            <Text className="text-sm font-neulis text-gray-500">
              {selected == null
                ? "Total"
                : `${data[selected].label}${
                    centerPct !== null ? ` • ${centerPct}%` : ""
                  }`}
            </Text>
          </View>
        )}
      </View>

      {selected != null && (
        <View className="mt-4 flex-row items-center">
      
          <Text className="font-semibold text-gray-900">
            {data[selected].label} • {data[selected].value} ({centerPct}%)
          </Text>
        </View>
      )}
    </View>
  );
};

export default CategoryChart;
