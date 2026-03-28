import { Cashback_Big_Icon, Upload_Arrow_Icon } from '@/assets';
import App_Text from '@/components/ui/Text';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { cashback_styles } from '@/styles/dashboard_styles/dashboard_profile_styles/cashback_styles';
import { cashback_heading_type } from '@/types/components_types/widget_type';
import React from 'react';
import { Pressable, View } from 'react-native';
import Two_Icons_Two_Texts from '../../cards_view/card_first_view/card_first_view_components/Two_Icons_Two_Texts';

const Cashback_Heading_Component = ({
  balance,
  handle_claim,
}: cashback_heading_type) => {
  return (
    <View style={[cashback_styles.mainContainer, { marginTop: 10 }]}>
      <Two_Icons_Two_Texts
        firstText="Cashback Balance"
        secondText={balance?.toString()}
        icon={<Cashback_Big_Icon />}
        icon2={
          <Pressable
            onPress={handle_claim}
            style={[
              cashback_styles.btnStyleContainer,
              Number(balance) > 5
                ? { backgroundColor: COLORS.midnightBlue }
                : { backgroundColor: COLORS.inputColor },
            ]}
          >
            <App_Text
              title="Claim"
              style={[
                { fontSize: SIZES.small, fontWeight: '600' },
                Number(balance) > 5
                  ? { color: COLORS.white }
                  : { color: COLORS.buttonMoreFaintTextColor },
              ]}
            />

            <View style={{ width: SIZES.medium, height: SIZES.medium }}>
              <Upload_Arrow_Icon
                color={
                  Number(balance) > 5
                    ? COLORS.white
                    : COLORS.buttonMoreFaintTextColor
                }
              />
            </View>
          </Pressable>
        }
        firstTextStyle={cashback_styles.firstTextStyle}
        secondTextStyle={cashback_styles.secondTextAdvStyle}
        text_label={false}
        customestyle={cashback_styles.custom}
      />
    </View>
  );
};

export default Cashback_Heading_Component;
