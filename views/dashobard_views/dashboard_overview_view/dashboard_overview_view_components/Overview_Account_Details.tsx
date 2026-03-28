import { Copy_Icon } from '@/assets';
import Account_Button from '@/components/ui/buttons/Account_Button';
import Icon_Button from '@/components/ui/buttons/Icon_Button';
import Text_With_Icon from '@/components/widget/Text_With_Icon';
import { account_details_styles } from '@/styles/components_styles/ui_styles/Buton_styles/account_details_styles';
import { overview_account_details_props } from '@/types/dashboard_types/dashboard_view_type';
import { copy_to_clipboard, toast_ios_copied } from '@/utils/copy_library';
import React, { memo } from 'react';
import { Pressable, View } from 'react-native';

const Overview_Account_Details = ({
  setModalCurrency,
  handlePress,
  account,
}: overview_account_details_props) => {
  return (
    <View style={account_details_styles.topStyle}>
      <View
        style={[
          account_details_styles.topStyle,
          {
            gap: 10,
          },
        ]}
      >
        <Account_Button title="Account" />

        {account?.accountName && (
          <Icon_Button
            title={
              account?.accountName
                ? `${account?.accountName?.slice(0, 8)}...`
                : ''
            }
            onPress={handlePress}
          />
        )}
      </View>

      {account?.accountNumber && (
        <Text_With_Icon
          text={account?.accountNumber || ''}
          containerStyle={account_details_styles.container}
          textStyle={account_details_styles.text}
          Icon={
            <Pressable
              onPress={async () => {
                await copy_to_clipboard(account?.accountNumber);
                toast_ios_copied('Copied');
              }}
              style={{ width: 20, height: 19 }}
            >
              <Copy_Icon />
            </Pressable>
          }
        />
      )}
    </View>
  );
};

export default memo(Overview_Account_Details);
