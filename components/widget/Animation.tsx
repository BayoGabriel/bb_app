import { animation_interface } from '@/types/outter_types';
import { MotiView } from 'moti';
import React from 'react';
import { StyleSheet } from 'react-native';

const Animation: React.FC<animation_interface> = ({ Component, style }) => {
  return (
    <MotiView
      // from={{ opacity: 0, translateY: 50 }}
      // animate={{ opacity: 1, translateY: 0 }}
      // transition={{ delay: 200 }}
      style={[styles.container, style]}
    >
      {Component}
    </MotiView>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
});

export default Animation;
