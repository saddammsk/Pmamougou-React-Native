import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import  BackIcon from '../../assets/icons/back-icon.svg'


type HeaderProps = {
  title: string;
};

const BackWithTitle: React.FC<HeaderProps> = ({ title }) => {
  const router = useRouter();

  return (
    <View className="flex-row justify-between items-center relative mb-6 mt-2">
      <TouchableOpacity
        onPress={() => router.back()}
        className="flex items-center justify-center w-12 h-12 bg-white rounded-[14px]"
      >
        <BackIcon />
      </TouchableOpacity>

      <Text style={{marginRight: 32}} className="flex-1 text-center text-xl text-black1 leading-[130%] tracking-[-0.4px] font-neulis-medium">
        {title}
      </Text>
    </View>
  );
};

export default BackWithTitle;
