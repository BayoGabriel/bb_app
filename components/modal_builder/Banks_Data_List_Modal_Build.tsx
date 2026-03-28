import { COLORS } from '@/constants/Colors';
import useKeyboard from '@/hooks/useKeyboard';
import { bank_data_list_modal_build_styles } from '@/styles/components_styles/modal_builder_styles/bank_data_list_modal_build_styles';
import {
  bank_data_list_modal_build_props,
  bank_list_item,
} from '@/types/dashboard_types/bank_type';
import { MaterialIcons } from '@expo/vector-icons';
import { BottomSheetFlatList } from '@gorhom/bottom-sheet';
import React, { Fragment, useMemo, useState } from 'react';
import {
  Keyboard,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import App_Text from '../ui/Text';
import { Bank_Loader_Icon } from '../ui/labels/Bank_Icon_Loader';

const Bank_Data_List_Modal_Build: React.FC<
  bank_data_list_modal_build_props
> = ({
  title,
  data,
  modalRef,
  onSelect,
  placeholder = 'Enter name, Account number',
}) => {
  const [filter, setFilter] = useState('');
  const keyboardOpen = useKeyboard();

  const filteredData = useMemo(() => {
    if (!filter) return data;
    return data.filter(
      (item) =>
        item?.name?.toLowerCase()?.includes(filter?.toLowerCase()) ||
        item?.bankCode?.toLowerCase()?.includes(filter?.toLowerCase()),
    );
  }, [filter, data]);

  const handleSelect = (item: bank_list_item) => {
    if (keyboardOpen) {
      Keyboard.dismiss();
      return;
    }
    onSelect(item);
    modalRef.current?.close();
    setFilter('');
  };

  return (
    <Fragment>
      <View style={bank_data_list_modal_build_styles.container}>
        <App_Text
          title={title}
          style={bank_data_list_modal_build_styles.reviewStyle}
        />

        <View style={bank_data_list_modal_build_styles.searchContainer}>
          <MaterialIcons
            name="search"
            size={24}
            color={COLORS.greyLigthText}
            style={bank_data_list_modal_build_styles.searchIcon}
          />

          <TextInput
            value={filter}
            style={bank_data_list_modal_build_styles.input}
            placeholder={placeholder}
            onChangeText={setFilter}
          />
        </View>

        <View style={bank_data_list_modal_build_styles.firstRow}>
          <BottomSheetFlatList
            data={filteredData}
            keyExtractor={(item: any, index: any) => `${item.code}-${index}`}
            renderItem={({ item }: any) => (
              <TouchableOpacity
                onPress={() => handleSelect(item)}
                style={bank_data_list_modal_build_styles.containerItem}
              >
                <Bank_Loader_Icon
                  intialValue={item?.name}
                  image={item?.logoImage}
                  flagIcon={
                    bank_data_list_modal_build_styles.contentDetailsImage
                  }
                />
                <Text>{item.name}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      </View>
    </Fragment>
  );
};

export default Bank_Data_List_Modal_Build;
