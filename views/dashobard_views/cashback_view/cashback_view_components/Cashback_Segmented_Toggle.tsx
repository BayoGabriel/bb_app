import App_Text from '@/components/ui/Text';
import { COLORS } from '@/constants/Colors';
import { cashback_styles } from '@/styles/dashboard_styles/dashboard_profile_styles/cashback_styles';
import { segmented_toggle_props } from '@/types/components_types/widget_type';
import React, { Fragment } from 'react';
import { TouchableOpacity, View } from 'react-native';

const Cashback_Segmented_Toggle: React.FC<segmented_toggle_props> = ({
  options,
  value,
  onChange,
}) => {
  return (
    <Fragment>
      <View style={cashback_styles.overviewbtn}>
        {options.map((option) => {
          const isActive = value === option;

          return (
            <TouchableOpacity
              key={option}
              onPress={() => onChange(option)}
              style={[
                cashback_styles.viewBtnStyle,
                {
                  backgroundColor: isActive ? COLORS.inputColor : COLORS.white,
                },
              ]}
            >
              <App_Text
                title={option}
                style={[
                  cashback_styles.btnTextStyle,
                  {
                    color: isActive ? COLORS.midnightBlue : COLORS.lightBlack,
                  },
                ]}
              />
            </TouchableOpacity>
          );
        })}
      </View>
    </Fragment>
  );
};

export default Cashback_Segmented_Toggle;
