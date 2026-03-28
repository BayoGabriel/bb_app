import { Trash_Icon } from '@/assets';
import App_Text from '@/components/ui/Text';
import { Currency_Formatter } from '@/components/widget/CurrencyFormatter';
import { single_group_styles } from '@/styles/dashboard_styles/bulk_transfer_styles/single_group_style';
import { Single_Group_Overview_Props } from '@/types/components_types/ui_types';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';

const Single_Group_Overview = ({
  amount,
  name,
  openDeleteModal,
}: Single_Group_Overview_Props) => {
  return (
    <View style={single_group_styles.container}>
      <View style={single_group_styles.first_container}>
        <App_Text title={name} style={single_group_styles.secondTextStyle} />

        <View style={single_group_styles.borderView} />

        <Currency_Formatter
          value={amount}
          currency={`₦`}
          textStlyes={single_group_styles.secondTextStyle}
        />
      </View>

      <TouchableOpacity
        onPress={openDeleteModal}
        style={single_group_styles.iconContainer}
      >
        <Trash_Icon />
      </TouchableOpacity>
    </View>
  );
};

export default Single_Group_Overview;
