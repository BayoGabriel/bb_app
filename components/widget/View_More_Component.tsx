import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { view_more_button_props } from '@/types/components_types/widget_type';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { ScaledSheet } from 'react-native-size-matters';
import App_Text from '../ui/Text';

const View_More_Button: React.FC<view_more_button_props> = ({
  title,
  onPress,
}) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.viewWrapper}>
      <View style={styles.viewWrapperContent}>
        <App_Text title={title} style={styles.viewWrapperContentText} />
        <View style={styles.viewWrapperContentIconBody}>
          <Ionicons
            name="chevron-forward-outline"
            size={18}
            color={COLORS.Primary}
          />
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default View_More_Button;

const styles = ScaledSheet.create({
  viewWrapper: {
    backgroundColor: COLORS.snowWhite,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: '14.5@ms',
    borderRadius: '20@ms',
  },

  viewWrapperContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: '6@ms',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    paddingHorizontal: '12@ms',
    paddingVertical: '4@ms',
  },

  viewWrapperContentText: {
    fontSize: SIZES.miniSmall,
    fontWeight: '500',
    color: COLORS.steelBlue,
  },

  viewWrapperContentIconBody: {
    backgroundColor: COLORS.PrimaryOpacityStateMore,
    width: '20@ms',
    height: '20@ms',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: '10@ms',
  },
});
