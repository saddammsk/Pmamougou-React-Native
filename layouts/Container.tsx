import React, { Component } from 'react';
import { View } from 'react-native';

export class Container extends Component<{ children: React.ReactNode }> {
  render() {
    return (
      <View className="max-w-[1024px] relative font-neulis w-full mx-auto px-5 py-2 flex-1">
        {this.props.children}
      </View>   
    )
  }
}

export default Container