import React from 'react';
import { TouchableOpacity, View, Text, Image } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

import CameraIcon from '@/assets/icons/camera-icon2.svg';
import RightBorder from '@/assets/icons/border-right.svg';
import LeftBorder from '@/assets/icons/border-left.svg';
import BorderBottomRight from '@/assets/icons/border-right-bottom.svg';
import BorderBottomLeft from '@/assets/icons/border-left-bottom.svg';

interface CameraCaptureProps {
  placeholderText?: string;
  onImageCaptured?: (uri: string) => void;
}

const DocCameraInput: React.FC<CameraCaptureProps> = ({
  placeholderText = 'Position your document here',
  onImageCaptured,
}) => {
  const [imageUri, setImageUri] = React.useState<string | null>(null);

  const openCamera = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      alert('Camera permission is required!');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      const uri = result.assets[0].uri;
      setImageUri(uri);
      onImageCaptured?.(uri);
    }
  };

  return (
    <TouchableOpacity
      onPress={openCamera}
      className="w-full relative bg-blue1 rounded-[12px] border border-dashed h-[180px] items-center justify-center border-primary"
    >
      <View className="w-full justify-between p-3 absolute left-0 top-0 h-full">
        <View className="flex-row justify-between items-center">
          <LeftBorder />
          <RightBorder />
        </View>
        <View className="flex-row justify-between items-center">
          <BorderBottomLeft />
          <BorderBottomRight />
        </View>
      </View>

      {imageUri ? (
        <Image
          source={{ uri: imageUri }}
          style={{ width: '100%', height: '100%', borderRadius: 12 }}
        />
      ) : (
        <>
          <CameraIcon />
          <Text className="text-sm text-gray4 text-center font-neulis mt-1">
            {placeholderText}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
};

export default DocCameraInput;
