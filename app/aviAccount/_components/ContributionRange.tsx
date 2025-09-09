import React, { useState } from 'react'
import { View, Text } from 'react-native'
import { Slider, styled } from 'tamagui'

const StyledThumb = styled(Slider.Thumb, {
  width: 16,
  height: 16,
  maxWidth: 20,
  maxHeight: 20,
  borderRadius: 100,
  borderWidth: 2,
  backgroundColor: '#fff',
  borderColor: '#2684FF',
  focusStyle: {
    backgroundColor: '#fff',
    borderColor: '#2684FF',
  },
})

const marks = [30, 50, 75, 99]

type ContributionRangeProps = {
  value: number
  onChange: (val: number) => void
}

export default function ContributionRange({ value, onChange }: ContributionRangeProps) {
  const [isActive, setIsActive] = useState(false)

  const handleChange = ([val]: number[]) => {
    const closest = marks.reduce((prev, curr) =>
      Math.abs(curr - val) < Math.abs(prev - val) ? curr : prev
    )
    onChange(closest) // 🔑 send value back to parent
  }

  return (
    <View className="w-full">
      <Slider
        min={marks[0]}
        max={marks[marks.length - 1]}
        step={1}
        value={[value]}
        onValueChange={handleChange}
        onSlideStart={() => setIsActive(true)}
        onSlideEnd={() => setIsActive(false)}
        className="w-full h-3"
      >
        <Slider.Track backgroundColor="#EDEFF7" className="rounded-full h-2.5">
          <Slider.TrackActive
            backgroundColor="#2684FF"
            className="rounded-full h-2"
          />
        </Slider.Track>
        <StyledThumb size="$2" index={0} />
      </Slider>

      <View className="flex-row justify-between mt-4">
        {marks.map((mark) => (
          <Text
            key={mark}
            className="text-xs font-neulis text-gray4"
            style={{ color: value === mark ? '#2684FF' : '#9ca3af' }}
          >
            {mark}%
          </Text>
        ))}
      </View>
    </View>
  )
}
