import React, { useState } from "react";
import { View, Text, LayoutChangeEvent } from "react-native";
import Svg, { Rect } from "react-native-svg";

export default function NetCashFlowCard() {
  const positive = 240;
  const negative = 120;
  const maxValue = Math.max(positive, negative);

  const [barWidth, setBarWidth] = useState(0); 
  const barHeight = 6;
  const radius = 5;

  const handleLayout = (e: LayoutChangeEvent) => {
    const { width } = e.nativeEvent.layout;
    setBarWidth(width); 
  };

  return (
    <View className="bg-white rounded-2xl w-full" onLayout={handleLayout}>
      <Text className="text-gray-500 text-sm mb-1">Net cashflow</Text>
      <Text className="text-black1 font-neulis-medium text-2xl leading-[140%] mb-1.5">
        €{positive}
      </Text>

      <View className="flex-row items-center mt-1">
        <View
          style={{
            width: 8,
            height: 8,
            borderRadius: 4,
            backgroundColor: "green",
            marginRight: 6,
          }}
        />
        <Text className="text-green1 font-neulis-medium text-xs tracking-[-0.17px]">
          Positive
        </Text>
      </View>

      {barWidth > 0 && (
        <View className="mt-4">
          <Svg height={40} width={barWidth}>
            <Rect
              x="0"
              y="0"
              rx={radius}
              ry={radius}
              width={(positive / maxValue) * barWidth}
              height={barHeight}
              fill="#00A91F"
            />

            <Rect
              x="0"
              y="16"
              rx={radius}
              ry={radius}
              width={(negative / maxValue) * barWidth}
              height={barHeight}
              fill="#D0091E"
            />
          </Svg>
        </View>
      )}
    </View>
  );
}
