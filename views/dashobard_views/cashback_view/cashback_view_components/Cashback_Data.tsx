import { Cash_Back_Gift_Icon } from '@/assets';
import App_Text from '@/components/ui/Text';
import { Currency_Formatter } from '@/components/widget/CurrencyFormatter';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { cashback_styles } from '@/styles/dashboard_styles/dashboard_profile_styles/cashback_styles';
import React from 'react';
import { View } from 'react-native';
import Two_Icons_Two_Texts from '../../cards_view/card_first_view/card_first_view_components/Two_Icons_Two_Texts';

const Cashback_Data = ({ data, balance }: { data: any; balance: any }) => {
  return (
    <View
      style={{
        paddingVertical: SIZES.medium,

        paddingHorizontal: SIZES.small,

        backgroundColor: COLORS.white,
        flexDirection: 'column',
        gap: 10,
        borderRadius: SIZES.large,
      }}
    >
      <View
        style={{
          borderWidth: 0.5,
          borderColor: COLORS.greyBlue,
          padding: SIZES.medium,
          borderRadius: SIZES.medium,
          flexDirection: 'row',
        }}
      >
        <View style={{ gap: 4 }}>
          <App_Text
            title="All time earning"
            style={{
              fontSize: SIZES.small,
              fontWeight: '400',
              color: COLORS.lightBlack,
            }}
          />

          <App_Text title={`₦ ${balance}`} style={{ color: COLORS.black }} />
        </View>
        <Cash_Back_Gift_Icon />
      </View>

      <View style={{ gap: 25, marginTop: 18 }}>
        {data.map((item: any, index: any) => (
          <Two_Icons_Two_Texts
            key={index}
            firstText={item.title}
            secondText={`${item.transactions} Transactions`}
            icon={<Cash_Back_Gift_Icon />}
            icon2={
              <View style={{ gap: 4 }}>
                <Currency_Formatter
                  value={item.amount}
                  currency="₦"
                  textStlyes={{
                    fontSize: SIZES.miniSmall,
                    fontWeight: '600',
                    color: COLORS.greyBlue,
                  }}
                />
                <App_Text
                  title={`${item.percentage}%`}
                  style={{
                    fontSize: SIZES.small,
                    fontWeight: '500',
                    color: COLORS.lightBlack,
                    textAlign: 'right',
                  }}
                />
              </View>
            }
            firstTextStyle={cashback_styles.firstTextAdvStyle}
            secondTextStyle={cashback_styles.secondTextStyle}
            text_label={true}
            customestyle={cashback_styles.custom}
          />
        ))}
      </View>
    </View>
  );
};

export default Cashback_Data;
