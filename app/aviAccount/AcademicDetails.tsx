import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import {MainLayout} from '@/layouts/MainLayout';
import { router } from 'expo-router';
import {Dropdown} from '@/components/common/Dropdown';
import {InputField} from '@/components/common/InputField';
import {KeyboardAvoidingLayout} from '@/layouts/KeyboardAvoidingLayout';
import BackButton from '@/components/common/BackButton';

const LevelOptions = [
  { label: 'Bachelor', value: 'bachelor' },
  { label: 'Master', value: 'master' },
  { label: 'PhD', value: 'phd' },
];

const TypeOptions = [
  { label: 'University', value: 'university' },
  { label: 'College', value: 'college' },
  { label: 'Other', value: 'other' },
];

const universities = [
  'Harvard University',
  'Stanford University',
  'Massachusetts Institute of Technology',
  'University of California, Berkeley',
  'University of Oxford',
  'University of Oxford',
  'University of Oxford',
  'University of Oxford',
  'University of Oxford',
  'University of Oxford',
  'University of Cambridge',
  'Yale University',
  'Princeton University',
  'Columbia University',
];


const cities = [
  'New York',
  'Los Angeles',
  'Chicago',
  'Houston',
  'Philadelphia',
  'Phoenix',
  'San Antonio',
  'San Diego',
  'Dallas',
  'San Jose',
  'Austin',
  'Jacksonville',
  'San Francisco',
  'Columbus',
  'Indianapolis',
];

export default function AcademicDetails() {

  const [level, setLevel] = useState('');
  const [type, setType] = useState('');
  const [discipline, setDiscipline] = useState('');

  const [university, setUniversity] = useState('');
  const [filteredUniversities, setFilteredUniversities] = useState<string[]>([]);
  const [selectedCity, setSelectedCity] = useState('');
  const [filteredCities, setFilteredCities] = useState<string[]>([]);

  const handleChange = (text: string) => {
    setUniversity(text);

    if (text.length === 0) {
      setFilteredUniversities([]);
      return;
    }

    const filtered = universities.filter((uni) =>
      uni.toLowerCase().includes(text.toLowerCase())
    );
    setFilteredUniversities(filtered);
  };

  const handleSelect = (name: string) => {
    setUniversity(name);
    setFilteredUniversities([]);
  };



  const handleChange1 = (text: string) => {
    setSelectedCity(text);

    if (text.length === 0) {
      setFilteredCities([]);
      return;
    }

    const filtered = cities.filter((city) =>
      city.toLowerCase().includes(text.toLowerCase())
    );
    setFilteredCities(filtered);
  };

  const handleSelect1 = (city: string) => {
    setSelectedCity(city);
    setFilteredCities([]);
  };


  return (
    <MainLayout>
      <KeyboardAvoidingLayout>
      <View className='flex-1 w-full'>
      <View className='items-center'>
      <View className='w-full  gap-2 flex-row'>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='flex-1 w-[40px] h-[5px] rounded-[8px] bg-primary/10'></View>
      <View className='flex-1  w-[40px]h-[5px] rounded-[8px] bg-primary/10'></View>
      </View>        
      </View>
      <BackButton/>
   
      <View className='items-center justify-center w-full max-w-full'>
        <View className='items-center pb-6'>
          <Text className='text-[32px] font-neulis-medium text-center mb-2 text-black1'>Your Institution Details</Text>
          <Text className='text-base font-neulis text-gray2 text-center'>In which institution will you continue 
          your studies in France?</Text>
        </View>

        <View className='w-full gap-4 pb-6 flex-1'>

        <Dropdown
            label="Level of Study"
            placeholder="Select level"
            options={LevelOptions}
            selectedValue={level}
            onSelect={setLevel}
          />

        <Dropdown
            label="Type of institution"
            placeholder="Select type"
            options={TypeOptions}
            selectedValue={type}
            onSelect={setType}
          />

      <View className="w-full relative">
      <InputField
        label="Name of the institution"
        value={university}
        onChangeText={handleChange}
        placeholder="Start typing university name..."
        keyboardType="default"
      />

      {filteredUniversities.length > 0 && (
        <View className="bg-white border border-gray-300 rounded-lg max-h-32 w-full">
          <FlatList
            data={filteredUniversities}
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => handleSelect(item)}
                className="p-3 border-b border-gray-200"
              >
                <Text>{item}</Text>
              </TouchableOpacity>
            )}
            nestedScrollEnabled={true}
          />
        </View>
      )}
      </View>

      <View className="w-full relative">
        <InputField
          label="City"
          value={selectedCity}
          onChangeText={handleChange1}
          placeholder="Enter city name"
          keyboardType="default"
        />

        {filteredCities.length > 0 && (
          <View className="bg-white border border-gray-300 rounded-lg max-h-32 w-full">
            <FlatList
              data={filteredCities}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => handleSelect1(item)}
                  className="p-3 border-b border-gray-200"
                >
                  <Text>{item}</Text>
                </TouchableOpacity>
              )}
              nestedScrollEnabled={true}
            />
          </View>
        )}
      </View>

      < InputField
          label='Discipline'
          value={discipline}
          onChangeText={setDiscipline}
          placeholder='Enter field of study'
          keyboardType='default'
        />

      </View>
        </View>

      <View className=' w-full gap-3 pt-2'>
       <TouchableOpacity
        style={{height: 64}}
         disabled={!level || !type || !university || !selectedCity || !discipline}
         onPress={() => router.push('/aviAccount/PersonalInformation')}
         activeOpacity={0.8}
         className={`group bg-primary text-center h-16 items-center justify-center p-2 rounded-[16px] ${!level || !type || !university || !selectedCity || !discipline ? 'opacity-50' : ''}`}
       >
         <Text className='text-white text-lg font-neulis-medium'>Continue</Text>
       </TouchableOpacity>

        </View>
        </View>
      </KeyboardAvoidingLayout>
    </MainLayout>
  );
}