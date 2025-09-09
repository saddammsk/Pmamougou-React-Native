import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import BackIcon from '@/assets/icons/back-icon.svg';
import {MainLayout} from '@/layouts/MainLayout';
import { router } from 'expo-router';
import { useState } from 'react';
import { Image } from 'expo-image';

const LanguagesScreen = () => {

    const [selectedLanguage, setSelectedLanguage] = useState('3');

  const languages = [
    { id: '1', name: 'Arabic', flag: require('@/assets/images/sa-flag.jpg') },
    { id: '2', name: 'Bengali', flag: require('@/assets/images/BD-flag.jpg') },
    { id: '3', name: 'English', flag: require('@/assets/images/GB-flag.png') },
    { id: '4', name: 'French', flag: require('@/assets/images/FR-flag.png') },
    { id: '5', name: 'German', flag: require('@/assets/images/DE-flag.png') },
    { id: '6', name: 'Hindi', flag: require('@/assets/images/IN-flag.jpg') },
    { id: '7', name: 'Italian', flag: require('@/assets/images/italy-flag.webp') },
    { id: '8', name: 'Japanese', flag: require('@/assets/images/JP-flag.png') },
    { id: '9', name: 'Javanese', flag: require('@/assets/images/GB-flag.png') },
    { id: '10', name: 'Korean', flag: require('@/assets/images/korean-flag.png') },
    { id: '11', name: 'Marathi', flag: require('@/assets/images/IN-flag.jpg') },
    { id: '12', name: 'Portuguese', flag: require('@/assets/images/pt-flag.png') },
    { id: '13', name: 'Russian', flag: require('@/assets/images/RU-flag.jpg') },
    { id: '14', name: 'Spanish', flag: require('@/assets/images/Spanish-flag.png') },
    { id: '15', name: 'Swahili', flag: require('@/assets/images/Swahili-flag.png') },
    { id: '16', name: 'Tamil', flag: require('@/assets/images/sri-lanka-flag.png') },
  ];
 


  return (
    <MainLayout>
        <View className="flex-row justify-between items-center relative mb-3 pt-6">
      <TouchableOpacity onPress={()=> router.back()} className="flex items-center justify-center w-12 h-12 bg-white rounded-[14px]">
        <BackIcon/>
      </TouchableOpacity>
          <Text className="flex-1 w-full text-center text-xl  text-black1 leading-[130%] tracking-[-0.4px] font-neulis-medium">
         Language
          </Text>
        </View>
        <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
        scrollEventThrottle={16}
        bounces={true}
        className="flex-1 pt-6 w-full" >
           <View className="bg-white rounded-2xl py-4">
      {languages.map((language, index) => (
        <TouchableOpacity
          key={language.id}
          onPress={() => setSelectedLanguage(language.id)}
          className={`flex-row items-center justify-between px-6 py-3 ${
            index < languages.length - 1 ? 'border-b border-gray-200' : ''
          }`}
          activeOpacity={0.7}
        >
          <View className="flex-row items-center gap-3">
            <Image
              style={{ width: 24, height: 16 }}
              source={language.flag}
              className="w-6 h-4 rounded-sm"
              resizeMode="contain"
            />
            <Text className="text-gray-500 font-neulis text-xs leading-normal">
              {language.name}
            </Text>
          </View>
          
          <View className="w-5 h-5 border-2 border-blue-500 rounded-full items-center justify-center">
            {selectedLanguage === language.id && (
              <View className="w-3 h-3 bg-blue-500 rounded-full" />
            )}
          </View>
        </TouchableOpacity>
      ))}
    </View>

          </ScrollView>
    
    </MainLayout>
  );
};

export default LanguagesScreen;