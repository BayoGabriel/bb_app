import Text_And_Loading_Text from '@/components/ui/Text_And_Loading_Text';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { two_icons_types } from '@/types/components_types/widget_type';
import { StyleSheet, View } from 'react-native';

const Two_Icons_Two_Texts = ({
  firstText,
  secondText,
  icon,
  icon2,
  text_label,
  firstTextStyle,
  secondTextStyle,
  customestyle,
}: two_icons_types) => {
  return (
    <View style={styles.container}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
        }}
      >
        <View style={[styles.iconContainer, { width: 60, height: 60 }]}>
          <View style={[styles.iconInnerContainer, { width: 42, height: 42 }]}>
            {icon}
          </View>
        </View>

        <Text_And_Loading_Text
          text_label={text_label}
          firstText={firstText}
          secondText={secondText}
          containerStyle={{
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 4,
          }}
          firstTextStyle={[styles.firstTextStyle, firstTextStyle]}
          secondTextStyle={[styles.secondTextStyle, secondTextStyle]}
        />
      </View>

      <View style={customestyle ? customestyle : styles.iconRightContainer}>
        {icon2}
      </View>
    </View>
  );
};

export default Two_Icons_Two_Texts;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },

  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.Secondary,
    borderRadius: 18,
  },

  iconInnerContainer: {
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
  },

  iconRightContainer: { width: 20, height: 20 },

  firstTextStyle: {
    fontSize: SIZES.miniSmall,
    fontWeight: '500',
    color: COLORS.greyBlue,
  },
  secondTextStyle: {
    fontSize: SIZES.miniSmall,
    fontWeight: '400',
    color: COLORS.steelBlue,
  },
});
