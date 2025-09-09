import React, { useState } from "react";
import { View, Text, TouchableOpacity, FlatList } from "react-native";
import LikeIcon from "@/assets/images/like-icon.svg";
import InfoIcon from "@/assets/images/info.svg";
import BookIcon from "@/assets/images/book.svg";
import File2Icon from "@/assets/images/file2.svg";
import CrossIcon from "@/assets/images/cross-icon.svg";
import DownArrowIcon from "@/assets/images/down-arrow.svg";

const FAQItem = ({ title, icon: Icon, bgColor, items }:any) => {
  const [open, setOpen] = useState(false);

  return (
    <View className="bg-white rounded-2xl py-2 pl-2 pr-3 mt-4">
      <TouchableOpacity
        className="flex-row items-center justify-between"
        onPress={() => setOpen(!open)}
      >
        <View className="flex-row items-center gap-3">
          <View
            className={`flex items-center justify-center rounded-[14px] w-12 h-12 ${bgColor}`}
          >
            <Icon width={24} height={24} />
          </View>
          <Text className="text-base font-neulis-medium tracking-[-0.17px] text-black1">
            {title}
          </Text>
        </View>
        <View className="flex items-center justify-center w-6 h-6">
          <DownArrowIcon width={16} height={16} />
        </View>
      </TouchableOpacity>

      {open && (
        <View className="mt-4">
          {items.map((item:any, index:any) => (
            <View
              key={index}
              className="mb-1 py-1 pl-7 relative"
              style={{
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <View
                style={{
                  position: "absolute",
                  left: 8,
                  top: 10,
                  width: 7,
                  height: 7,
                  borderRadius: 999,
                  backgroundColor: "#00C48C", 
                }}
              />
              <Text className="font-neulis text-xs leading-[140%] text-black1">
                {item}
              </Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
};

export default function KnowFaqs() {
  const data = [
    {
      title: "What residents love",
      icon: LikeIcon,
      bgColor: "bg-green3",
      items: [
        "Walking distance to campus",
        "Great natural light",
        "Quiet neighborhood",
        "Modern appliances",
      ],
    },
    {
      title: "Good to know",
      icon: InfoIcon,
      bgColor: "bg-blue1",
      items: [
        "Walking distance to campus",
        "Great natural light",
        "Quiet neighborhood",
        "Modern appliances",
      ],
    },
    {
      title: "How to Book",
      icon: BookIcon,
      bgColor: "bg-green4",
      items: [
        "Walking distance to campus",
        "Great natural light",
        "Quiet neighborhood",
        "Modern appliances",
      ],
    },
    {
      title: "Housing Regulations",
      icon: File2Icon,
      bgColor: "bg-purple",
      items: [
        "Walking distance to campus",
        "Great natural light",
        "Quiet neighborhood",
        "Modern appliances",
      ],
    },
    {
      title: "Cancellation Conditions",
      icon: CrossIcon,
      bgColor: "bg-orange3",
      items: [
        "Walking distance to campus",
        "Great natural light",
        "Quiet neighborhood",
        "Modern appliances",
      ],
    },
  ];

  return (
    <View className="mt-10">
      <Text className="text-base font-neulis-medium leading-[140%] text-black1">
        What to know
      </Text>
      {data.map((faq, index) => (
        <FAQItem key={index} {...faq} />
      ))}
    </View>
  );
}
