import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert, Platform } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import * as ImagePicker from 'expo-image-picker';
import DownloadIcon from '@/assets/icons/download-icon1.svg';
import CameraIcon from '@/assets/icons/upload-img-icon.svg';
import ArrowUpIcon from '@/assets/icons/upload-file-icon.svg';

interface FileUploadProps {
  onFileSelect?: (file: any) => void;
  maxSize?: number; // in MB
  allowedTypes?: string[];
  title?: string;
  description?: string;
}

export default function FileUploadSalary({ 
  onFileSelect,
  maxSize = 4,
  allowedTypes = ['pdf', 'jpg', 'jpeg', 'png'],
  title = "Upload salary slips or tax documents",
  description = "Allowed formats: PDF, JPG, JPEG, PNG (4 MB max.)"
}: FileUploadProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [selectedFile, setSelectedFile] = useState<any>(null);

  const validateFile = (file: any) => {
    // Check file size (convert to MB)
    const fileSizeInMB = file.size / (1024 * 1024);
    if (fileSizeInMB > maxSize) {
      Alert.alert('File too large', `File size must be less than ${maxSize}MB`);
      return false;
    }

    // Check file type
    const fileExtension = file.name?.split('.').pop()?.toLowerCase();
    if (!allowedTypes.includes(fileExtension)) {
      Alert.alert('Invalid file type', `Please upload a ${allowedTypes.join(', ')} file`);
      return false;
    }

    return true;
  };

  const handleFileSelect = async (file: any) => {
    if (validateFile(file)) {
      setSelectedFile(file);
      onFileSelect?.(file);
    }
  };

  const takePhoto = async () => {
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission needed', 'Camera permission is required to take photos');
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        const file = {
          uri: result.assets[0].uri,
          name: `photo_${Date.now()}.jpg`,
          type: 'image/jpeg',
          size: result.assets[0].fileSize || 0,
        };
        handleFileSelect(file);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to take photo. Please try again.');
    }
  };

  const uploadFile = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: allowedTypes.map(type => `*/*`),
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets[0]) {
        const file = {
          uri: result.assets[0].uri,
          name: result.assets[0].name,
          type: result.assets[0].mimeType,
          size: result.assets[0].size || 0,
        };
        handleFileSelect(file);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to upload file. Please try again.');
    }
  };

  return (
    <View className={`w-full rounded-[12px] border-2 border-dashed border-primary p-4 ${selectedFile ? 'bg-white' : 'bg-blue1'}`}>
      <TouchableOpacity
        onPress={uploadFile}
        activeOpacity={0.8}
        className={`w-full rounded-lg p-4 items-center justify-center`}>
        <View className="items-center">
          <DownloadIcon 
            color={selectedFile ? '#10B981' : '#6B7280'} 
            className=""
          />
          <Text className="text-gray-700 text-xl font-neulis-medium text-center mb-1 mt-4">
            {selectedFile ? selectedFile.name : title}
          </Text>
          <Text className="text-gray-500 text-sm font-neulis text-center">
            {description}
          </Text>
        </View>
      </TouchableOpacity>

      <View className="flex-row gap-2 mt-4">
        <TouchableOpacity
          onPress={takePhoto}
          activeOpacity={0.8}
          className="flex-1 bg-primary flex-row items-center gap-2 justify-center py-4 px-4 rounded-[16px]"
        >
          <CameraIcon className="" />
          <Text className="text-white font-neulis-medium ml-2">Take Photo</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={uploadFile}
          activeOpacity={0.8}
          className="flex-1 bg-black1 flex-row items-center justify-center gap-2 py-4 px-4 rounded-[16px]"
        >
          <ArrowUpIcon color="white" className="" />
          <Text className="text-white font-neulis-medium ml-2">Upload File</Text>
        </TouchableOpacity>
      </View>

      {selectedFile && (
        <View className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
          <Text className="text-green-800 font-neulis-medium">File selected:</Text>
          <Text className="text-green-700 font-neulis text-sm">{selectedFile.name}</Text>
        </View>
      )}
    </View>
  );
} 