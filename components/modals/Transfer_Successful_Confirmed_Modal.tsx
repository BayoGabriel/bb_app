import React, { forwardRef } from 'react';
import { StyleSheet, View } from 'react-native';
import BottomSheet from '@gorhom/bottom-sheet';
import { COLORS } from '@/constants/Colors';
import Slide_From_Modal_Down_Modal from '@/components/modals/Slide_From_Modal_Down_Modal';
import App_Button from '../ui/buttons/Button';
import App_Toggle from '../ui/buttons/App_Toggle';
import App_Text from '../ui/Text';
import App_Image_With_Content from '@/components/widget/App_Image_With_Content';
import { Bank_Loader_Icon } from '@/components/ui/labels/Bank_Icon_Loader';
import set_amount_styles from '@/styles/dashboard_styles/set_amount_styles';
import { Confirm_Check } from '@/assets';

const Transfer_Successful_Confirmed_Modal = forwardRef<BottomSheet>((props, ref) => {
 
  return (
    
    <Slide_From_Modal_Down_Modal
      ref={ref}
      size={['40%', '50%']}
      indicator_slide="close"
      modalStyle={{
        alignSelf: 'center',
        width: '95%',
        marginHorizontal: 10,
      }}
    >
        <View style={styles.container}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
  {/* Bank Loader Icon */}
  <Bank_Loader_Icon
    intialValue="ALAT by WEMA"
    flagIcon={set_amount_styles.topBankIconStyle}
    style={{ width: 40, height: 40, marginRight: 10 }} // adjust size here
  />

  {/* Confirm Check */}
  <Confirm_Check style={{ width: 40, height: 40 }} /> 
</View>

      {/* Right: amount */}
      <App_Text
        title="-₦25,000.00"
        style={styles.amountText}
      />
    </View>
      {/* <App_Image_With_Content
              // image={IMAGES.avatarIcon}
              textImage={true}
              icon={
                <Bank_Loader_Icon
                  intialValue="ALAT by WEMA"
                  flagIcon={set_amount_styles.topBankIconStyle}
                />
              }
              title={'Grace Kent'}
              content={'GT Bank - 01233456789'}
            /> */}
      <View style={styles.content}>
        <View style={styles.beneficiary}>
        <App_Text
            title="Transfer to Thomas Kent M. is successfully confirmed."
            style={{  fontSize: 18 }}
            titleColor={COLORS.greyBlue}
        />
            {/* <App_Text title="Save beneficiary"/>
            <App_Toggle/> */}
        </View>
        <View style={{alignItems: 'center', flexDirection: 'row', gap: 10, marginBottom: 20}}>
            <View style={{width: '50%'}}>
                <App_Button
                    style={{backgroundColor: COLORS.buttonFaintBGColor }}
                    titleColor={COLORS.primaryBlack}
                    title="Receipt"
                    onPress={() => {}}
                />
            </View>
            <View style={{width: '50%'}}>
                <App_Button
                    style={{ backgroundColor: COLORS.primaryBlack }}
                    title="Done"
                    textColor={COLORS.primaryBlack}
                    onPress={() => {}}
                />
            </View>
        </View>
      </View>
    </Slide_From_Modal_Down_Modal>
  );
});

export default Transfer_Successful_Confirmed_Modal;

const styles = StyleSheet.create({
  content: {
    flex: 1,
    padding: 20,
    backgroundColor: COLORS.white,
    flexDirection: 'column',
    gap: 20
  },
  beneficiary: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center', // vertically center
    justifyContent: 'space-between', // push image left, text right
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  amountText: {
    fontSize: 18,
    color: COLORS.primaryBlack,
    textAlign: 'right',
  },
});
