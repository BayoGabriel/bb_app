// components/ui/labels/BankDataModal.tsx
import React, { forwardRef, useMemo } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import BottomSheet from '@gorhom/bottom-sheet';
import { Bank_Icons } from '@/constants/bank_icons';
import global_styles from '@/styles/general_styles/global_style';
import { Bank_Loader_Icon } from '../ui/labels/Bank_Icon_Loader';

type BankType = { name: string; code: string | number };

type Props = {
  sendData: (bank: BankType) => void;
};

const Bank_Data_Modal = forwardRef<BottomSheet, Props>(({ sendData }, ref) => {
  const snapPoints = useMemo(() => ['50%', '80%'], []);

  return (
    <BottomSheet ref={ref} index={-1} snapPoints={snapPoints}>
      <View style={{ flex: 1, padding: 16 }}>
        <Text style={global_styles.descriptionText}>Select Bank</Text>

        <FlatList
          data={Bank_Icons}
          keyExtractor={(item) =>
            (item.code !== undefined ? item.code : item.name).toString()
          }
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                global_styles.rowSpaceBetween,
                { paddingVertical: 12, alignItems: 'center' },
              ]}
              onPress={() => {
                sendData({ name: item.name, code: item.code ?? '' });
                (ref as any)?.current?.close();
              }}
            >
              <View style={global_styles.rowCenter}>
                <Bank_Loader_Icon
                  intialValue={item.name}
                  flagIcon={{ width: 30, height: 30, marginRight: 10 }}
                />
                <Text style={global_styles.descriptionText}>{item.name}</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      </View>
    </BottomSheet>
  );
});

export default Bank_Data_Modal;
