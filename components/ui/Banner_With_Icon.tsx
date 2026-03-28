import { Small_Check_Success_Green } from '@/assets';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet, View } from 'react-native';
import App_Text from './Text';
// import { COLORS, SIZES } from 'constants/theme'
// import AppText from './Text'
// import IMAGES from 'constants/images'

export default function Banner_With_Icon({
  leadingIcon = false,
  trailingIcon = false,
  title = '',
  container = {},
  titleStyle = {},
}) {
  return (
    <View style={[styles.container, container]}>
      {leadingIcon && (
        <View style={styles.iconBadge}>
          <Small_Check_Success_Green />
        </View>
      )}

      <App_Text title={title} style={[styles.titleStyle, titleStyle]} />

      {trailingIcon && (
        <View style={styles.iconBadge}>
          <Small_Check_Success_Green />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: COLORS.softSeafoam,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: 16,
  },

  titleStyle: {
    fontSize: SIZES.small,
    color: COLORS.emeraldGreen,
    fontWeight: '500',
    textTransform: 'uppercase',
  },

  iconBadge: {
    width: 16,
    height: 16,
  },
});
