import { View, Text, TouchableOpacity } from 'react-native';
import LucideQrCodeIcon from '@/assets/images/lucide_qr-code.svg';
import DownloadIcon from '@/assets/images/download.svg';
import ShareIcon from '@/assets/images/share.svg';
import BackIcon from '@/assets/icons/back-icon.svg';

import {MainLayout} from '@/layouts/MainLayout';
import { router } from 'expo-router';

const QRCodeScreen = () => {

  const handleSave = () => {
    console.log('Save QR code');
  };

  const handleShare = () => {
    console.log('Share QR code');
  };

  return (
    <MainLayout>
      <View className="flex-row justify-between items-center relative pt-6">
    <TouchableOpacity onPress={()=> router.back()} className="flex items-center justify-center w-12 h-12 bg-white rounded-[14px]">
      <BackIcon/>
    </TouchableOpacity>
        <Text className="flex-1 w-full text-center text-xl  text-black1 leading-[130%] tracking-[-0.4px] font-neulis-medium">
        Mobile Transfer
        </Text>
      </View>
      <View className='pt-8'>
      <View className="bg-white rounded-2xl px-1 pt-1 pb-4">
        <View className="bg-blue-200 rounded-2xl py-10 px-5 flex items-center justify-center">
          <LucideQrCodeIcon width={120} height={120} />
        </View>

        <View className="flex-row gap-2.5 mt-4 px-3">
          <TouchableOpacity
            onPress={handleSave}
            className="flex-1 flex-row items-center justify-center h-12 bg-primary rounded-2xl"
          >
            <DownloadIcon width={20} height={20} fill="#FFFFFF" />
            <Text className="text-white font-neulis-medium text-sm ml-2">Save</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleShare}
            className="flex-1 flex-row items-center justify-center h-12 bg-black rounded-2xl"
          >
            <ShareIcon width={20} height={20} fill="#FFFFFF" />
            <Text className="text-white font-neulis-medium text-sm ml-2">Share</Text>
          </TouchableOpacity>
        </View>
      </View>
      </View>
    </MainLayout>
  );
};

export default QRCodeScreen;