import { Face_Pay_Icon } from '@/assets';
import App_Text from '@/components/ui/Text';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import React, { Fragment } from 'react';
import { View } from 'react-native';
import { ScaledSheet } from 'react-native-size-matters';

const data = [
  //   { icon: Extract_Account, title: 'Extract Account', name: 'account' },
  { icon: Face_Pay_Icon, title: 'Face Pay', name: 'face' },
];

const Account_Image_Tab = () => {
  return (
    <Fragment>
      <View style={styles.container}>
        {data?.map((item: any, key) => {
          const IconComponent = item.icon;

          return (
            <View
              key={key}
              style={[styles.icon_wrapper, styles.icon_wrapper_selected]}
            >
              <IconComponent color={COLORS.white} />

              <App_Text
                title={item?.title}
                style={[styles.icon_text, styles.icon_text_selected]}
              />
            </View>
          );
        })}
      </View>
    </Fragment>
  );
};

export default Account_Image_Tab;

const styles = ScaledSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '40@ms',
    borderWidth: 1,
  },

  icon_wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: '16@ms',
    paddingVertical: '13.5@ms',
    borderRadius: '40@ms',
  },

  icon_wrapper_selected: {
    backgroundColor: COLORS.midnightBlue,
  },

  icon_wrapper_un_selected: { backgroundColor: COLORS.Secondary },

  icon_text: { fontSize: SIZES.miniSmall, fontWeight: '500' },

  icon_text_selected: { color: COLORS.white },

  icon_text_un_selected: { color: COLORS.newFaintColor },
});
