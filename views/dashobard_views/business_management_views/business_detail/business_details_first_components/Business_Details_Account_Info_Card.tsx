import { Copy_Icon, Right_Arrow } from '@/assets';
import App_Text from '@/components/ui/Text';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import React from 'react';
import { Pressable, View } from 'react-native';

type AccountInfoCardProps = {
  accountNumber?: string;
  bankName?: string;
  onCopyPress?: () => void;
  onAccountPress?: () => void;
};

const Business_Details_Account_Info_Card: React.FC<AccountInfoCardProps> = ({
  accountNumber,
  bankName,
  onCopyPress,
  onAccountPress,
}) => {
  return (
    <View
      style={{
        backgroundColor: COLORS.white,
        paddingVertical: 24,
        paddingHorizontal: 24,
        marginTop: 16,
        borderWidth: 1,
        borderRadius: 12,
        borderColor: COLORS.VisionSubColor,
      }}
    >
      {/* Account Number */}
      <View
        style={{
          marginTop: 20,
          flexDirection: 'row',
          justifyContent: 'space-between',
          gap: 12,
          alignItems: 'center',
        }}
      >
        <App_Text
          title="Boldswitch Account Number"
          style={{
            fontWeight: '400',
            fontSize: SIZES.small,
            color: COLORS.lightBlack,
          }}
        />

        <View style={{ flexDirection: 'row', gap: 6, alignItems: 'center' }}>
          <App_Text
            title={accountNumber || '-'}
            style={{
              fontWeight: '500',
              fontSize: SIZES.miniSmall,
              color: COLORS.greyBlue,
            }}
          />
          {onCopyPress && (
            <Pressable onPress={onCopyPress} style={{ width: 24, height: 24 }}>
              <Copy_Icon color={COLORS.RareBlue} />
            </Pressable>
          )}
        </View>
      </View>

      {/* Account Type */}
      <View
        style={{
          marginTop: 20,
          flexDirection: 'row',
          justifyContent: 'space-between',
          gap: 12,
          alignItems: 'center',
        }}
      >
        <App_Text
          title="Account Type"
          style={{
            fontWeight: '400',
            fontSize: SIZES.small,
            color: COLORS.lightBlack,
          }}
        />

        <Pressable
          style={{ flexDirection: 'row', gap: 6, alignItems: 'center' }}
          onPress={onAccountPress}
          disabled={!onAccountPress}
        >
          <App_Text
            title={bankName || '-'}
            style={{
              fontWeight: '500',
              fontSize: SIZES.miniSmall,
              color: COLORS.greyBlue,
            }}
          />

          {onAccountPress && (
            <View style={{ width: 24, height: 24 }}>
              <Right_Arrow />
            </View>
          )}
        </Pressable>
      </View>
    </View>
  );
};

export default Business_Details_Account_Info_Card;
