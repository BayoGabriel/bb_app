import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet, View } from 'react-native';
import App_Text from '../ui/Text';

interface TextBadgeInterface {
  title: string;
  titleColor?: string;
  backgroundColor?: string;
  leadingIcon?: boolean;
  smallStatusContainer?: any;
}

const Text_Badge = ({
  title,
  titleColor = COLORS.emeraldGreen,
  backgroundColor = COLORS.pastelGreen,
  leadingIcon = false,
  smallStatusContainer,
}: TextBadgeInterface) => {
  return (
    <View
      style={[
        {
          ...styles.smallStatusContainer,
          backgroundColor: backgroundColor,
        },
        smallStatusContainer,
      ]}
    >
      {/* {leadingIcon && (
        <Image source={IMAGES.shuffleIcon} style={styles.iconStyle} />
      )} */}
      <App_Text
        title={title}
        style={{ ...styles.statusStyle, color: titleColor }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  smallStatusContainer: {
    paddingBottom: 4,
    paddingHorizontal: 10,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 5,
  },
  statusStyle: {
    fontSize: SIZES.miniSmall,
    fontWeight: '400',
  },
  iconStyle: {
    width: 18,
    height: 18,
  },
});

export default Text_Badge;
