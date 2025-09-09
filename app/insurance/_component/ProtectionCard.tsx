import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import StarIcon from "@/assets/images/star-icon.svg";


interface Badge {
  label: string;
  bgColor: string;
}

interface ProtectionCardProps {
  image: any;
  badges?: Badge[];
  price: string;
  Icon: any;
  title: string;
  subtitle: string;
  rating: string;
  description: string;
  buttonText?: string;
  onPress?: () => void;
}

const ProtectionCard: React.FC<ProtectionCardProps> = ({
  image,
  badges = [],
  price,
  Icon,
  title,
  subtitle,
  rating,
  description,
  buttonText = 'Request a Quote',
  onPress,
}) => {
  return (
    <View className="bg-white w-full rounded-2xl p-1 pb-4">
      <View className="relative">
        <Image source={image} className="w-full h-[215px]" style={{width: "100%" ,height: 215, borderRadius: 16}} resizeMode="cover" />
        
        <View className="flex items-start flex-col gap-[5px] absolute top-4 left-5">
          {badges.map((badge, idx) => (
            <View
              key={idx}
              className={`px-[11px] h-[19px] flex items-center justify-center rounded-full`}
              style={{ backgroundColor: badge.bgColor }}
            >
              <Text className="text-[10px] text-white font-semibold uppercase">
                {badge.label}
              </Text>
            </View>
          ))}
        </View>

        <View className="text-xs flex-row absolute bottom-3 left-5 font-neulis text-white bg-black1/80 inline-flex items-center rounded-xl px-3 h-10">
          <Text className="text-base font-neulis-medium text-white">{price}</Text>
          <Text className="text-xs text-white">/month</Text>
        </View>
      </View>

      <View className="px-3">
        <View className="pt-[18px] pb-4 flex-row items-start justify-between">
          <View className="flex-row items-center gap-4">
            <View className="rounded-[14px] bg-blue1 w-12 h-12 flex items-center justify-center">
              <Icon className="w-6 h-6" />
            </View>
            <View>
              <Text className="pb-1 text-black1 font-neulis-medium text-base">{title}</Text>
              <Text className="text-xs text-gray2 font-neulis">{subtitle}</Text>
            </View>
          </View>
          <View className="flex-row items-center gap-2.5">
            <StarIcon className="w-4 h-4" />
            <Text className="text-sm font-neulis text-gray2">{rating}</Text>
          </View>
        </View>

        <Text className="text-xs font-neulis text-gray2 pb-4">{description}</Text>

        <TouchableOpacity
          onPress={onPress}
          className="bg-primary rounded-2xl h-12 justify-center items-center"
        >
          <Text className="text-base text-white font-neulis-medium">{buttonText}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ProtectionCard;
