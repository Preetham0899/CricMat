import React from 'react';
import { ImageBackground, StyleSheet } from 'react-native';

const bg = require('../assets/images/background.jpg');

const BackgroundWrapper = ({ children }: { children: React.ReactNode }) => (
  <ImageBackground source={bg} style={styles.background} resizeMode="cover">
    {children}
  </ImageBackground>
);

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default BackgroundWrapper;
