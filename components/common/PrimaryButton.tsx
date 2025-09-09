import React from 'react';
import { TouchableOpacity, Text, GestureResponderEvent, ActivityIndicator, Linking } from 'react-native';

type PrimaryButtonProps = {
  title: string;
  onPress?: (event: GestureResponderEvent) => void;
  disabled?: boolean;
  loading?: boolean;
  type?: 'button' | 'submit' | 'link';
  href?: string; 
  className?: string;
};

const buttonTypeClasses: Record<'button' | 'submit' | 'link', string> = {
  button: 'bg-primary',
  submit: 'bg-primary',
  link: 'bg-transparent',
};

const textTypeClasses: Record<'button' | 'submit' | 'link', string> = {
  button: 'text-white',
  submit: 'text-white',
  link: 'text-primary underline',
};

export default function PrimaryButton({
  title,
  onPress,
  disabled = false,
  loading = false,
  type = 'button',
  href,
  className = '',
}: PrimaryButtonProps) {
  const handlePress = (event: GestureResponderEvent) => {
    if (disabled || loading) return;
    if (type === 'link' && href) {
      Linking.openURL(href);
    } else if (onPress) {
      onPress(event);
    }
  };

  return (
    <TouchableOpacity
    style={{height: 64}}
      className={[
        buttonTypeClasses[type],
        type !== 'link' ? 'h-16 rounded-[16px] px-4 py-3 justify-center items-center' : '',
        disabled || loading ? 'opacity-50' : '',
        className,
      ].join(' ')}
      onPress={handlePress}
      disabled={disabled || loading}
      activeOpacity={type === 'link' ? 0.6 : 0.7}
    >
      {loading && type !== 'link' ? (
        <ActivityIndicator color={'#fff'} />
      ) : (
        <Text className={`text-lg font-neulis-semibold ${textTypeClasses[type]}`}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
}