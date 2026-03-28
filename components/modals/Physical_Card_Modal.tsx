import cards_model from '@/api/models/dashboard_model/cards_model/cards_model';
import { COMING_SOON } from '@/assets';
import Slide_From_Modal_Down_Modal from '@/components/modals/Slide_From_Modal_Down_Modal';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React, { forwardRef } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import App_Button from '../ui/buttons/Button';
import App_Text from '../ui/Text';

const Physical_Card_Modal = forwardRef<BottomSheetModal>((props, ref) => {
  const { closePhysicalCardModal } = cards_model();
  const items = [
    'Convenient access to your funds anytime, anywhere.',
    'Accepted globally for both online and in-store purchases.',
    'Enhanced security and easy management.',
  ];
  return (
    <Slide_From_Modal_Down_Modal
      ref={ref}
      size={['60%']}
      indicator_slide="close"
      modalStyle={{
        alignSelf: 'center',
        width: '95%',
        marginHorizontal: 10,
        marginBottom: 30,
        borderRadius: 30,
      }}
    >
      <View style={physical_card_modal_type.content}>
        <Image source={COMING_SOON} style={{ width: '100%' }} />
        <App_Text
          title="Boldswitch Physical Card"
          style={physical_card_modal_type.title}
        />
        <View
          style={{
            flexDirection: 'column',
            alignItems: 'flex-start',
            width: '100%',
            gap: 2,
          }}
        >
          {items.map((item: any, index: number) => (
            <Text key={index} style={physical_card_modal_type.subTitle}>
              {'\u2022'} {item}
            </Text>
          ))}
        </View>
        <App_Button
          title="Close"
          onPress={closePhysicalCardModal}
          backgroundColor={COLORS.springMeadow}
          titleColor={COLORS.RareBlue}
          borderRadius={8}
          borderColor={COLORS.springMeadow}
        />
      </View>
    </Slide_From_Modal_Down_Modal>
  );
});

export default Physical_Card_Modal;

export const physical_card_modal_type = StyleSheet.create({
  content: {
    padding: 20,
    backgroundColor: COLORS.white,
    flexDirection: 'column',
    gap: 20,
    // alignItems: "center",
    // justifyContent: "center",
    flex: 1,
  },

  beneficiary: {
    flexDirection: 'column',
    width: '100%',
  },
  title: {
    fontSize: SIZES.large,
    fontWeight: '600',
    color: COLORS.primaryBlack,
    marginBottom: 0,
  },
  subTitle: {
    fontSize: SIZES.lminiSmall,
    fontWeight: '400',
    color: COLORS.lightBlack,
  },
});
