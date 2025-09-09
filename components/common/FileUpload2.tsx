import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import DownloadIcon from '@/assets/icons/download-icon1.svg';
import ArrowUpIcon from '@/assets/icons/upload-file-icon.svg';

interface FileUploadProps {
  onFileSelect?: (file: any) => void;
  maxSize?: number; // in MB
  allowedTypes?: string[];
  title?: string;
  description?: string;
}

export default function FileUpload2({
  onFileSelect,
  maxSize = 4,
  allowedTypes = ['pdf', 'jpg', 'jpeg', 'png'],
  title = "Drag and drop here or click to download",
  description = "Allowed formats: PDF, JPG, JPEG, PNG (4 MB max.)"
}: FileUploadProps) {
  const [selectedFile, setSelectedFile] = useState<any>(null);

  const validateFile = (file: any) => {
    const fileSizeInMB = file.size / (1024 * 1024);
    if (fileSizeInMB > maxSize) {
      Alert.alert('File too large', `File size must be less than ${maxSize}MB`);
      return false;
    }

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
          />
          <Text className="text-gray-700 text-xl font-neulis-medium text-center mb-1 mt-4">
            {selectedFile ? selectedFile.name : title}
          </Text>
          <Text className="text-gray-500 text-sm font-neulis text-center">
            {description}
          </Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={uploadFile}
        activeOpacity={0.8}
        className="mt-4 bg-primary flex-row items-center justify-center gap-2 py-4 px-4 rounded-[16px]"
      >
        <ArrowUpIcon color="white" className="mr-2" />
        <Text className="text-white font-neulis-medium ml-2">Choose File</Text>
      </TouchableOpacity>

      {selectedFile && (
        <View className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
          <Text className="text-green-800 font-neulis-medium">File selected:</Text>
          <Text className="text-green-700 font-neulis text-sm">{selectedFile.name}</Text>
        </View>
      )}
    </View>
  );
}
