import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  StyleSheet,
} from 'react-native';
import { Image } from 'expo-image';
import RequestIcon from '@/assets/images/request-icon.svg';
import RightArrow from '@/assets/images/right-arrow.svg';
import NotiIcon from '@/assets/images/noti-icon.svg';
import SmallCheck from '@/assets/images/step-checked-green-icon.svg';
import CheckGrey from '@/assets/images/step-check-gray-icon.svg';
import DoubleCheck from '@/assets/images/double-check.svg';
import TranslateLang from '@/assets/images/translate-lang.svg';
import PlusIcon from '@/assets/images/plus-icon.svg';
import MinusIcon from '@/assets/images/minus.svg';
import AttachmentIcon from '@/assets/images/attachment-icon.svg';
import SendIcon from '@/assets/images/send-icon.svg';
import { router } from 'expo-router';

export default function IndividualChat() {
  const [isMainFaqs, setIsMainFaqs] = useState(false);
  const [message, setMessage] = useState('');
  const scrollRef = useRef<ScrollView>(null);
  const inputRef = useRef(null);
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  useEffect(() => {
    const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

    const showSub = Keyboard.addListener(showEvent, (e) => {
      const h = e.endCoordinates?.height ?? 0;
      setKeyboardHeight(h);
      setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 50);
    });

    const hideSub = Keyboard.addListener(hideEvent, () => {
      setKeyboardHeight(0);
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      style={styles.flex}
      className='flex-1'
    >
      <View className="bg-white flex-1 w-full pb-6">
        <View className="w-full" style={{paddingTop: 64}}>
          <View className="w-full max-w-[1024px] mx-auto px-5 overflow-hidden">
            <View className="items-center text-center">
              <View className="w-full">
                <View className="relative pb-6">
                  <View className="flex-row items-center justify-between">
                    <View className="flex-row items-center gap-3">
                      <TouchableOpacity onPress={()=> router.back()} className="flex items-center justify-center w-12 h-12 bg-blue1 rounded-[14px] relative z-[1]">
                        <RightArrow width={20} height={20} />
                      </TouchableOpacity>
                      <View>
                        <Text className="text-base font-neulis-medium text-black2 -tracking-[0.165px]">
                          University Heights Studio
                        </Text>
                        <Text className="text-[13px] font-neulis text-black2/60 -tracking-[0.165px]">
                          From 1/09/2025 • 9 months
                        </Text>
                      </View>
                    </View>
                    <TouchableOpacity onPress={()=> router.push("/_home/NotificationScreen")} className="bg-blue1 p-3 rounded-[14px] w-12 h-12 items-center justify-center">
                      <NotiIcon width={20} height={20} />
                    </TouchableOpacity>
                  </View>
                </View>

                <View className="border-b border-gray3 -ml-[8%]" style={{ width: '115%' }} />

                <View className="pb-2.5">
                  <View className="flex-row relative">
                    <View className="absolute w-full h-1 bg-blue4 rounded-full top-2.5" />
                    <View className="absolute h-1 bg-green1 rounded-full top-2.5" style={{ width: '30%' }} />

                    <View className="items-center flex-1">
                      <View className="p-0.5 mb-2 mt-1 bg-white z-[1] items-center justify-center">
                        <SmallCheck width={12} height={12} />
                      </View>
                      <Text className="text-center font-neulis -tracking-[0.165px] text-gray4 text-[13px] max-w-[59px]">
                        Message sent
                      </Text>
                    </View>

                    <View className="items-center flex-1">
                      <View className="p-0.5 mb-2 mt-1 items-center justify-center bg-white rounded-full">
                        <CheckGrey width={12} height={12} />
                      </View>
                      <Text className="text-center font-neulis -tracking-[0.165px] text-gray4 text-[13px] max-w-[59px]">
                        Proposal received
                      </Text>
                    </View>

                    <View className="items-center flex-1">
                      <View className="p-0.5 mb-2 mt-1 items-center justify-center bg-white rounded-full">
                        <CheckGrey width={12} height={12} />
                      </View>
                      <Text className="text-center font-neulis -tracking-[0.165px] text-gray4 text-[13px] max-w-[59px]">
                        Accept reservation
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          </View>

          <TouchableOpacity onPress={()=> router.push('/insurance/Insurance')} className="bg-primary py-3.5">
            <View className="flex-row items-center justify-center gap-2">
              <RequestIcon width={16} height={16} />
              <Text className="text-sm text-white font-bold -tracking-[0.165px]">Send a Reservation Request</Text>
            </View>
          </TouchableOpacity>

        </View>

        <ScrollView
          ref={scrollRef}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ paddingBottom: 0, flexGrow: 1 }}
          onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}
        >
          <View className="w-full bg-sky-1200 max-w-[1024px] mx-auto">
            <View className="px-5 py-4 bg-gradient-to-b from-sky-1200 to-sky-1300">
              <View className="flex-row items-center gap-3 bg-white rounded-xl mb-4 p-4">
                <Image
                  source={require('@/assets/images/reserve-img1.png')}
                  className="w-16 h-16 rounded-xl"
                  style={{ width: 122, height: 90 }}
                  contentFit="cover"
                />
                <View>
                  <Text className="text-base font-neulis-medium leading-[19px] text-black1 pb-2">Student Village Apartments</Text>
                  <Text className="text-xs font-neulis leading-[14px] text-gray2">Downtown Campus • Studio</Text>
                </View>
              </View>

              <View className="gap-4">
                <View className="max-w-[248px] ml-auto mb-2.5" style={{ width: '80%' }}>
                  <View className="bg-primary p-3 rounded-2xl rounded-br-[4px] max-w-[248px] mb-1.5 w-full ml-auto">
                    <Text className="text-[13px] text-white font-neulis -tracking-[0.165px]">Hi! {"I'm"} interested in your studio apartment. Is it still available?</Text>
                  </View>
                  <View className="flex-row items-center justify-end gap-2">
                    <Text className="text-gray4 text-[11px] font-neulis -tracking-[0.165px]">Today 1:45 PM</Text>
                    <DoubleCheck width={12} height={12} />
                  </View>
                </View>

                <View className="flex-row items-start justify-between">
                  <View className="max-w-[248px] w-full" style={{ width: '80%' }}>
                    <View className="bg-white p-3 rounded-2xl rounded-bl-[4px] mb-1.5 w-full ml-auto">
                      <Text className="text-[13px] text-gray2 font-neulis -tracking-[0.165px]">Hello! Yes, {"it's"} still available. Thanks for your interest!</Text>
                    </View>
                    <View className="flex-row items-center justify-end gap-2">
                      <Text className="text-gray4 text-[11px] font-neulis -tracking-[0.165px]">Today 1:52 PM</Text>
                    </View>
                  </View>
                  <TranslateLang width={16} height={16} />
                </View>

                <View className="max-w-[248px] w-full ml-auto mb-2.5" style={{ width: '80%' }}>
                  <View className="bg-primary p-3 rounded-2xl rounded-br-[4px] mb-1.5 w-full ml-auto">
                    <Text className="text-[13px] text-white font-neulis -tracking-[0.165px]">Perfect! Could I schedule a viewing? {"I'm"} available this week.</Text>
                  </View>
                  <View className="flex-row items-center justify-end gap-2">
                    <Text className="text-gray4 text-[11px] font-neulis -tracking-[0.165px]">Today 1:55 PM</Text>
                    <DoubleCheck width={12} height={12} />
                  </View>
                </View>

                <View className="flex-row items-start justify-between pb-4">
                  <View className="max-w-[248px] w-full" style={{ width: '80%' }}>
                    <View className="bg-white p-3 rounded-2xl rounded-bl-[4px] mb-1.5 w-full ml-auto">
                      <Text className="text-[13px] text-gray2 font-neulis -tracking-[0.165px]">Of course! When would work best for you? {"I'm"} free Tuesday through Friday afternoons.</Text>
                    </View>
                    <View className="flex-row items-center justify-end gap-2">
                      <Text className="text-gray4 text-[11px] font-neulis -tracking-[0.165px]">Today 2:10 PM</Text>
                    </View>
                  </View>
                  <TranslateLang width={16} height={16} />
                </View>

                <View className="w-full">
                  <View className="flex-row max-w-[112px] items-center justify-center gap-1.5 bg-white rounded-full" style={{ width: 112 }}>
                    <View className="h-10 inline-flex items-center justify-center">
                      <View className="w-2 h-2 rounded-full bg-gray3" />
                    </View>
                    <View className="h-10 inline-flex items-center justify-center">
                      <View className="w-2 h-2 rounded-full bg-blue4" />
                    </View>
                    <View className="h-10 inline-flex items-center justify-center">
                      <View className="w-2 h-2 rounded-full bg-blue4" />
                    </View>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </ScrollView>

        <View style={[styles.inputContainer, Platform.OS === 'android' ? { marginBottom: keyboardHeight } : null]} className="w-full max-w-[1024px] mx-auto">
          <View className="py-4 px-5 bg-white border-t border-b border-gray1">
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center gap-3">
                <Image source={require('@/assets/images/jerome-user.png')} style={{ width: 40, height: 40, borderRadius: 20 }} />
                <View>
                  <Text className="text-sm font-neulis-medium tracking-[-0.165px] text-shadow-black2">Jérôme de StudPay</Text>
                  <Text className="text-[10px] font-neulis text-gray2 tracking-[-0.165px] max-w-[167px]">Answers all your questions while waiting for the return of your owner</Text>
                </View>
              </View>

              <TouchableOpacity onPress={() => setIsMainFaqs((p) => !p)} className="bg-black1 rounded-2xl w-12 h-12 items-center justify-center">
                {!isMainFaqs ? <PlusIcon width={20} height={20} /> : <MinusIcon width={20} height={20} />}
              </TouchableOpacity>
            </View>

            {isMainFaqs && (
              <View className="pt-6 pb-3">
                {['When can I visit?', "What's the price?", 'What documents needed?', 'Is it still available?'].map((q, i) => (
                  <TouchableOpacity key={i} className="py-2.5 px-[11px] bg-blue1 rounded-xl mb-2 flex-row items-center">
                    <Text className="text-[13px] font-neulis text-black1 tracking-[-0.165px]">{q}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          <View className="bg-white w-full flex-row items-center py-2 relative">
            <TouchableOpacity className="absolute left-5 mt-1.5" onPress={() => {}}>
              <AttachmentIcon width={20} height={20} />
            </TouchableOpacity>

            <TextInput
              ref={inputRef}
              value={message}
              onChangeText={setMessage}
              onFocus={() => setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100)}
              placeholder="Type your message..."
              placeholderTextColor="rgba(128, 128, 128, 0.5)"
              className="text-gray4 px-[60px] text-base font-neulis leading-7 flex-1"
              style={styles.textInput}
            />

            <TouchableOpacity className="absolute right-5 mt-1.5" onPress={() => { Keyboard.dismiss(); }}>
              <SendIcon width={20} height={20} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  inputContainer: { backgroundColor: 'transparent' },
  textInput: { paddingVertical: 10, paddingRight: 12 },
});
