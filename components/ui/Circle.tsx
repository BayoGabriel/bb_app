import { COLORS } from '@/constants/Colors';
import { circle_interface } from '@/types/components_types/ui_types';
import { Image, StyleSheet, View } from 'react-native';

export default function Cirlce({
  size = 30,
  color = COLORS.Primary,
  image,
}: circle_interface) {
  return image ? (
    <Image
      source={image}
      style={[
        styles.circleStyle,
        {
          height: size,
          width: size,
          backgroundColor: color,
          borderRadius: 200,
        },
      ]}
    />
  ) : (
    <View
      style={[
        styles.circleStyle,
        {
          height: size,
          width: size,
          backgroundColor: color,
          borderRadius: size / 2,
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  circleStyle: {
    borderRadius: 15,
  },
});
