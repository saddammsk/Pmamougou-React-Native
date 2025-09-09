import React, { Component } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';


export class KeyboardAvoidingLayout extends Component<{ children: React.ReactNode }> {
render() {
return (
        <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
        style={{ flex: 1 }}
        >
        <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 0 }}
        scrollEventThrottle={16}
        bounces={true}
        className="flex-1 pb-2"
        keyboardShouldPersistTaps="handled"> 
        {this.props.children}
        </ScrollView>
        </KeyboardAvoidingView>
    
);
}
}

export default KeyboardAvoidingLayout