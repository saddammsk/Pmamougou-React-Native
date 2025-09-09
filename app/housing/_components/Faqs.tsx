import { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import InfoIcon from "@/assets/images/info2.svg";
import DownArrowIcon from "@/assets/images/down-arrow.svg";

function FAQItem({ title, bgColor, Icon, items }:any) {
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
            <Icon width={20} height={20} />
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
        <View className="pl-7">
          {items.map((item:any, index:any) => (
            <View
              key={index}
              className="mb-1 py-1 pl-7 relative"
              style={{ flexDirection: "row", alignItems: "center" }}
            >
             
              <Text className="font-neulis text-xs leading-[140%] text-black1">
                {item}
              </Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

export default function FAQ() {
  return (
    <View className="mt-10">
      <Text className="text-base font-neulis-medium leading-[140%] text-black1">
        Frequently asked questions
      </Text>

      <FAQItem
        title="Is internet included?"
        bgColor="bg-blue1"
        Icon={InfoIcon}
        items={["Yes, high-speed WiFi is included in the rent."]}
      />

      <FAQItem
        title="Can I have guests?"
        bgColor="bg-blue1"
        Icon={InfoIcon}
        items={["Guests are allowed, but please check with your landlord first."]}
      />

      <FAQItem
        title="Is the area safe?"
        bgColor="bg-blue1"
        Icon={InfoIcon}
        items={["Yes, the neighborhood is considered very safe."]}
      />
    </View>
  );
}
