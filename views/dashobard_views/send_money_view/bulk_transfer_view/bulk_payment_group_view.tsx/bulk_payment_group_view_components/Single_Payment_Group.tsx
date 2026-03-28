import { Edit_Icon, Plus_Funds, Trash_Icon } from '@/assets';
import App_Text from '@/components/ui/Text';
import Text_And_Loading_Text from '@/components/ui/Text_And_Loading_Text';
import { COLORS } from '@/constants/Colors';
import { overview_card_styles } from '@/styles/components_styles/widget_styles/overview_card_styles';
import { single_payment_styles } from '@/styles/dashboard_styles/bulk_transfer_styles/single_group_style';
import { single_payment_group_Props } from '@/types/components_types/widget_type';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';

const Single_Payment_Group = ({
  title,
  amount,
  beneficiaries,
  loading,
  containerStyle,
  textStyles,
  openDeleteModal,
  handleOpenOfficeSalary,
  openEditModal,
}: single_payment_group_Props) => {
  return (
    <View
      style={[
        containerStyle,
        {
          backgroundColor: COLORS.white,
          paddingHorizontal: 23,
          paddingVertical: 15,
          borderRadius: 15,
          marginBottom: 20,
          gap: 4,
        },
      ]}
    >
      <View
        style={{
          gap: 14,
          paddingBottom: 12,
          borderBottomWidth: 1,
          borderBottomColor: COLORS.VisionSubColor,
        }}
      >
        <View
          style={[
            single_payment_styles.flexContainer,
            { justifyContent: 'space-between' },
          ]}
        >
          <App_Text title={title} style={single_payment_styles.title} />
          <View style={[single_payment_styles.flexContainer, { gap: 25 }]}>
            <TouchableOpacity
              onPress={openEditModal}
              style={single_payment_styles.iconContainer}
            >
              <Edit_Icon />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={openDeleteModal}
              style={single_payment_styles.iconContainer}
            >
              <Trash_Icon />
            </TouchableOpacity>
          </View>
        </View>
        <View
          style={[
            single_payment_styles.flexContainer,
            { justifyContent: 'space-between', marginTop: 10 },
          ]}
        >
          <Text_And_Loading_Text
            firstText="Total Group Amount"
            secondText={amount}
            text_label={false}
            containerStyle={{
              // width: '40%',
              gap: 7,
              flexDirection: 'column',
              alignItems: 'flex-start',
            }}
            firstTextStyle={[
              overview_card_styles.firstTextIncomeStyle,
              textStyles?.firstTextStyle,
            ]}
            secondTextStyle={[
              overview_card_styles.secondTextIncomeStyle,
              textStyles?.secondTextStyle,
            ]}
            loading={loading}
            loaderHeight={25}
            loaderWidth={50}
          />
          <Text_And_Loading_Text
            firstText="Beneficiaries"
            secondText={beneficiaries?.toString()}
            containerStyle={{
              // width: '',
              gap: 7,
              flexDirection: 'column',
              alignItems: 'flex-end',
            }}
            firstTextStyle={[
              overview_card_styles.firstTextIncomeStyle,
              textStyles?.firstTextStyle,
            ]}
            secondTextStyle={[
              overview_card_styles.secondTextIncomeStyle,
              textStyles?.secondTextStyle,
            ]}
            loading={loading}
            loaderHeight={25}
            loaderWidth={50}
          />
        </View>
      </View>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'flex-end',
          marginTop: 10,
        }}
      >
        <TouchableOpacity
          style={{ width: 20, height: 20 }}
          onPress={handleOpenOfficeSalary}
        >
          <Plus_Funds color={COLORS.RareBlue} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Single_Payment_Group;
