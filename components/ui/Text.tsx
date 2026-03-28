import { COLORS } from '@/constants/Colors';
import fonts from '@/utils/fonts';
import React from 'react';
import { StyleProp, Text, TextStyle } from 'react-native';
import { ScaledSheet } from 'react-native-size-matters';

/**
 * App_Text component for rendering text.
 *
 * @param {Object} props - Component props.
 * @param {string} props.title - Text to be displayed.
 * @param {StyleProp<TextStyle>} props.style - Additional style for the text.
 * @returns {JSX.Element} App_Text component.
 */
const App_Text: React.FC<{
  title: string | undefined;
  style?: StyleProp<TextStyle>;
  onPress?: () => void;
}> = ({ title, style, onPress }) => {
  return (
    <Text onPress={onPress} style={[styles.title, style]}>
      {title}
    </Text>
  );
};

const styles = ScaledSheet.create({
  title: {
    color: COLORS.steelBlue,
    fontSize: fonts.heading5.fontSize,
    fontWeight: '600',
  },
});

export default App_Text;
