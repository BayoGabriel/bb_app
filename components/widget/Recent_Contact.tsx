import ClockIcon from '@/assets/svgs/Clock_Icon';
import { COLORS } from '@/constants/Colors';
import CONSTANT from '@/constants/contants';
import { Use_Local_Storage } from '@/hooks/Use_Local_Storage';
import { recent_contact_styles } from '@/styles/components_styles/widget_styles/recent_contact_styles';
import { recent_interface } from '@/types/components_types/widget_type';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import { Bank_Loader_Icon } from '../ui/labels/Bank_Icon_Loader';
import App_Text from '../ui/Text';
import Circle_Button from './Circle_Button';
import { Verify_Bold_Icon } from './Verify_Bold_Icon';

export default function Recent_Contact({ storageName }: recent_interface) {
  const { getItem } = Use_Local_Storage(storageName || '');
  const [data, setData] = useState();

  const handleContact = async () => {
    try {
      const storage = await getItem();
      setData(storage);
    } catch (error) {}
  };

  useEffect(() => {
    handleContact();
  }, [storageName]);

  const handleSelectRecent = (data: any) => {
    router.push({
      pathname: '/dashboard/send_money/Send_Amount',
      params: {
        transferParams: JSON.stringify(data),
      },
    });
  };

  return (
    <FlatList
      data={data}
      horizontal
      style={recent_contact_styles.container}
      keyExtractor={(_, index) => index?.toString()}
      contentContainerStyle={recent_contact_styles.contentContainerStyle}
      pagingEnabled
      renderItem={({ item, index }) => {
        return (
          <Circle_Button
            key={index}
            textImage={
              storageName !== CONSTANT.RECENT_BOLD_CONTACT
                ? true
                : item?.imageExtension
                  ? true
                  : true
            }
            iconImage={
              storageName !== CONSTANT.RECENT_BOLD_CONTACT ? (
                <Bank_Loader_Icon
                  intialValue={item?.imageExtension}
                  flagIcon={recent_contact_styles.ImageStyle}
                />
              ) : (
                <Verify_Bold_Icon
                  image={item?.imageExtension}
                  styles={recent_contact_styles.ImageStyle}
                />
              )
            }
            label={item?.receiverName}
            backgroundColor={COLORS.pastelGreen}
            height={40}
            width={40}
            size={16}
            labelStyle={recent_contact_styles.labelStyle}
            onPress={() => handleSelectRecent(item)}
          />
        );
      }}
      ListEmptyComponent={() => (
        <View style={recent_contact_styles.empty}>
          <View style={recent_contact_styles.clock}>
            <ClockIcon />
          </View>
          <App_Text
            style={recent_contact_styles.emptyStateLabelStyle}
            title="No recent transaction yet"
          />
        </View>
      )}
    />
  );
}
