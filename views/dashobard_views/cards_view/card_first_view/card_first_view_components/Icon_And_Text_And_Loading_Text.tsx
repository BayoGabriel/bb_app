import Text_And_Loading_Text from '@/components/ui/Text_And_Loading_Text';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import React from 'react';
import { StyleSheet, View } from 'react-native';

const Icon_And_Text_And_Loading_Text = ({
  firstText,
  secondText,
  icon,
}: {
  firstText: string;
  secondText: any;
  icon: any;
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>{icon}</View>
      <Text_And_Loading_Text
        firstText={firstText}
        secondText={secondText}
        containerStyle={{
          flexDirection: 'column',
          alignItems: 'flex-end',
        }}
        firstTextStyle={[styles.firstTextStyle]}
        secondTextStyle={[styles.secondTextStyle]}
      />
    </View>
  );
};

export default Icon_And_Text_And_Loading_Text;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },

  iconContainer: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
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
