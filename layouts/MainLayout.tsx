import React, { Component } from 'react';
import { View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {Container} from './Container';
import { SafeAreaView } from 'react-native-safe-area-context';

export class MainLayout extends Component<{ children: React.ReactNode }> {
  render() {
    return (
      <LinearGradient
        colors={['#E4F2F9', '#D8E3F1']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={{ flex: 1 }}
      >  
      <SafeAreaView
            style={{ flex: 1}} 
            edges={['top', 'bottom']}   
          >
        <Container>
          <View className='w-full flex-1'>
          {this.props.children}
          </View>
        </Container>
      </SafeAreaView>
      </LinearGradient>
    );
  }
}

export default MainLayout