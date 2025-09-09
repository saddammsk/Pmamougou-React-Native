import React from 'react';
import { Switch, XStack } from 'tamagui';

interface SwitchButtonProps {
  checked: boolean;
  onToggle: (checked: boolean) => void;
  value?: string;
  required?: boolean;
  className?: string;

}

export const SwitchButton: React.FC<SwitchButtonProps> = ({
  checked,
  onToggle,
  value,
  required = false,
  className = "",

}) => {
  return (
    <XStack alignItems="center" space="$2">
      <Switch
        checked={checked}
        onCheckedChange={onToggle}
        backgroundColor={checked ? "#0D8CFF" : "#9DA2B2"}
        paddingHorizontal="$1"
        size="$4"
        padding={2}
        width={51}
      >
        <Switch.Thumb 
          backgroundColor="#fff" 
          height={24} 
          width={24} 
          animation="bouncy" 
        />
      </Switch>

    </XStack>
  );
};

export default SwitchButton;