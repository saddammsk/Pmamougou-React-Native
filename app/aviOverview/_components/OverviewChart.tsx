import React from "react";
import { View, Text } from "react-native";
import Svg, { Circle } from "react-native-svg";

type Props = {
  percentage: number; 
};

const DonutChart = ({ percentage }: Props) => {
  const size = 200;     
  const strokeWidth = 20; 
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = percentage / 100; 

  return (
    <View className="items-center justify-center">
      <Svg width={size} height={size}>
        <Circle
          stroke="#FFFFFF"
          fill="none"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
        />
        <Circle
          stroke="#00FF63"
          fill="none"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={circumference - progress * circumference}
          strokeLinecap="round"
          rotation="-90"
          originX={size / 2}
          originY={size / 2}
        />
      </Svg>

      <View className="absolute items-center">
        <Text className="text-[40px] font-neulis-medium text-green-400">
          {percentage}%
        </Text>
        <Text className="text-xs text-white">funds released</Text>
      </View>
    </View>
  );
};

export default DonutChart;
