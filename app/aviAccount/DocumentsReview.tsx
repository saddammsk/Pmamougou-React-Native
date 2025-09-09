import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import MainLayout from '@/layouts/MainLayout';
import { router } from 'expo-router';
import CheckboxIcon from '@/assets/icons/checkbox-green.svg';
import { Image } from 'expo-image';
import UploadIcon from '@/assets/icons/upload-file-icon.svg';
import InfoIcon from '@/assets/icons/info-icon2.svg';
import BackButton from '@/components/common/BackButton';
import * as DocumentPicker from "expo-document-picker";


export default function DocumentsReview() {


const handleUpload = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "*/*",
        multiple: false,
        copyToCacheDirectory: true,
      });

      if (!result.canceled) {
        const file = result.assets[0];
        console.log("Picked file:", file.uri);
        console.log("File name:", file.name);
        console.log("File size:", file.size);
      }
    } catch (error) {
      console.error("Upload failed:", error);
    }
  };

  return (
    <MainLayout>
      <View className='flex-1 w-full'>
      <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 0 }}
      scrollEventThrottle={16}
      bounces={true}
      className="flex-1 w-full" >

      <View className='items-center w-full'>
      <View className='w-full  gap-2 flex-row'>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='flex-1  w-[40px]h-[5px] rounded-[8px] bg-primary/10'></View>
      </View>        
      </View>
      <BackButton/>
      
    <View className='items-center justify-center w-full max-w-full'>
      <View className='items-center pb-10'>
        <Text className='text-[32px] font-neulis-medium text-center mb-2 text-black1'>Review your documents</Text>
        <Text className='text-base font-neulis text-gray2 text-center'>Make sure all documents are 
        correctly uploaded</Text>
      </View>

      <View className='w-full gap-4 flex-1'>
      <View className='bg-white rounded-[12px] p-4'>
        <Text className='text-black1 text-base font-neulis-medium mb-4'>Passport</Text>
        <View className='flex-col items-start justify-start gap-1'>
          <Image style={{width: 100, height: 60}} resizeMode='contain' source={require('@/assets/images/passport-img.png')} className='min-w-[100px] h-[60px] object-contain' />
          <Text className='text-black1 text-xs font-neulis'>Passport.pdf</Text>
        </View>
        <View className='flex-row items-center gap-2 my-4'>
          <CheckboxIcon />
          <Text className='text-black1 text-xs font-neulis'>Requirements met</Text>
        </View>
        <TouchableOpacity className='bg-black1 h-12 items-center justify-center rounded-[12px] p-2'>
          <Text className='text-white text-sm text-center font-neulis-medium'>Remove</Text>
        </TouchableOpacity>
      </View>

      <View className='bg-white rounded-[12px] p-4'>
        <Text className='text-black1 text-base font-neulis-medium mb-3'>Letter of Admission</Text>
     
        <View className='flex-row items-center gap-2 mb-4'>
          <CheckboxIcon />
          <Text className='text-black1 text-xs font-neulis'>Will be uploaded later</Text>
        </View>
        <TouchableOpacity onPress={handleUpload} className='bg-primary h-12 flex-row gap-2 items-center justify-center rounded-[12px] p-2'>
          <UploadIcon />
          <Text className='text-white text-sm text-center font-neulis-medium'>Upload</Text>
        </TouchableOpacity>
      </View>

      <View className='bg-blue4 border border-primary rounded-[12px] p-4'>
        <View className='flex-row items-center gap-2 mb-4'>
        <InfoIcon/>
        <Text className='text-black1 text-base font-neulis-medium'>Pending Documents</Text>
        </View>
        <Text className='text-gray2 text-sm font-neulis mb-4'>You can continue with your application. {"We'll"} remind you to upload the missing documents before final approval.</Text>
        <Text className='text-primary text-sm font-neulis'>Letter of admission upload pending</Text>
      </View>
  

      </View>
    </View>

      <View className=' w-full gap-3 pt-6'>
       <TouchableOpacity
       style={{height: 64}}
        onPress={() => router.push('/aviAccount/ChooseYourPlan')}
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px]`}
       >
         <Text className='text-white text-lg font-neulis-semibold'>Proceed to Calculator</Text>
       </TouchableOpacity>

        </View>

      </ScrollView>
      </View>
    </MainLayout>
  );
}