import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { Colors } from '../../constants/Colors';

interface EventHubLogoProps {
  scale?: number;
  withText?: boolean;
}

export default function EventHubLogo({ scale = 1, withText = true }: EventHubLogoProps) {
  return (
    <View style={[styles.container, { transform: [{ scale }] }]}>
      <Image 
        source={require('../../assets/images/logo.png')} 
        style={withText ? styles.logoWithText : styles.logoIconOnly} 
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoWithText: {
    width: 200,
    height: 56,
  },
  logoIconOnly: {
    width: 56,
    height: 56,
  },
});
