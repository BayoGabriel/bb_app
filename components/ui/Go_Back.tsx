import { Back_Arrow } from '@/assets';
import { COLORS } from '@/constants/Colors';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

/**
 * GoBack component that renders a back button with an arrow icon.
 *
 * @param onPress - The function to be called when the button is pressed.
 
 */

const Go_Back: React.FC<{
  onPress: () => void;
}> = ({ onPress }) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.button}>
      {/* <Image source={IMAGES.backArrowIcon} style={styles.imageStyle} /> */}
      <View style={styles.imageStyle}>
        <Back_Arrow />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.Secondary,
  },

  imageStyle: {
    width: 28,
    height: 28,
  },
});

export default Go_Back;
