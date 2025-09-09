import React from 'react';
import { TouchableOpacity, View, Text, Image } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import CameraIcon from '@/assets/icons/self-icon2.svg';

interface CameraCaptureProps {
  placeholderText?: string;
  onImageCaptured?: (uri: string) => void;
}

const SelfCameraInput: React.FC<CameraCaptureProps> = ({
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
      className="w-full relative bg-blue1 rounded-full border border-dashed h-[40vh] items-center justify-center border-primary"
    >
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

export default SelfCameraInput;
