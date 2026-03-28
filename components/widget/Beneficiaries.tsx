import { Flexible_Search_Icon } from '@/assets';
import beneficiary_styles from '@/styles/dashboard_styles/beneficiary_styles';
import { beneficiary_props } from '@/types/components_types/widget_type';
import React, { useState } from 'react';
import { FlatList, View } from 'react-native';
import Item_List_Loader from '../ui/Item_List_Loader';
import Beneficiary_Item_List from './Beneficiary_Item_List';
import Empty_Container from './Empty_Container';
import Logo_Type_Loader from './Logo_Type_Loader';
import Search_Input from './Search_Input';

const Beneficiaries = ({
  isLoading,
  beneficiaryData,
  onPressMethod,
  onPress,
  search_state = false,
}: beneficiary_props) => {
  const [beneficiary, setBeneficiary] = useState('');

  const [search, setSearch] = useState<any>([]);

  const handle_search = (text: string) => {
    setBeneficiary(text);

    if (text.length > 0) {
      let value = beneficiaryData?.filter((item: any) =>
        item.tag.toLowerCase().includes(text.toLowerCase()),
      );

      setSearch(value);

      return;
    }

    setSearch([]);
  };

  const getCategory = (details: any) => {
    const category =
      details?.category === 'bill'
        ? `${details?.billerNumber}  ${details?.billType}`
        : details?.category === 'bold'
          ? `${details?.accountNumber}  BOLDSWITCH`
          : `${details?.accountNumber}  ${details?.bankName?.slice(0, 26)}${
              details?.bankName?.length > 25 ? '...' : ''
            }`;

    return category;
  };

  return (
    <View>
      {search_state && (
        <Search_Input
          value={beneficiary}
          onChangeText={handle_search}
          placeholder="Search"
          leftIcon={<Flexible_Search_Icon />}
        />
      )}

      <View>
        {isLoading ? (
          <FlatList
            data={[1, 2, 3]}
            keyExtractor={(key: any, index) => index?.toString()}
            renderItem={({ index }) => <Item_List_Loader key={index} />}
          />
        ) : (
          <FlatList
            data={beneficiary ? search : beneficiaryData}
            keyExtractor={(item, index) => index?.toString()}
            renderItem={({ item }) => (
              <Beneficiary_Item_List
                item={item}
                tag={`${item?.tag?.slice(0, 26)}${
                  item?.tag?.length > 26 ? '...' : ''
                }`}
                category={getCategory(item)}
                textImage={true}
                icon={
                  <Logo_Type_Loader
                    type={item?.category}
                    name={item?.bankName}
                    bold_image={item?.beneficiaryProfilePhotoExt}
                    serviceCategrory={item?.serviceCategrory}
                    serviceID={item?.serviceID}
                    styles={beneficiary_styles.ImageStyle}
                  />
                }
                queryId="beneficiaries_other"
                queryParam="beneficiaries-transfer"
                onPress={() => onPress?.(item)}
                onPress_Top={() => onPressMethod?.(item)}
              />
            )}
            ListEmptyComponent={() => (
              <Empty_Container title={'No beneficiaries have been saved'} />
            )}
          />
        )}
      </View>
    </View>
  );
};

export default Beneficiaries;
