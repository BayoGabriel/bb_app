import { SIZES } from '@/constants/font_size';
import send_money_style from '@/styles/dashboard_styles/send_money_style';
import global_styles from '@/styles/general_styles/global_style';
import { add_payment_group_modal_props } from '@/types/dashboard_types/bank_type';
import React, { Fragment } from 'react';
import { Platform, Text, View } from 'react-native';
import App_Text_Input_Bottom_Sheet_Field from '../ui/App_Text_Input_Bottom_Sheet_Field';
import App_Button from '../ui/buttons/Button';
import Animation from '../widget/Animation';
import Slide_From_Down_Modal from './Slide_From_Down_Modal';

const Add_Payment_Group_Modal = ({
  addPaymentRef,
  onSubmit,
  onDismiss,
  handleGroupName,
  name,
}: add_payment_group_modal_props) => {
  return (
    <Fragment>
      <Slide_From_Down_Modal
        ref={addPaymentRef}
        onDismiss={onDismiss}
        size={Platform.OS === 'ios' ? ['32%'] : ['35%']}
        indicator_slide={'close'}
        enableDynamicSizing={false}
        enableOverDrag={true}
        enablePanDownToClose={true}
        modalStyle={{
          alignSelf: 'center',
          // width: '95%',
          marginHorizontal: 10,
          marginBottom: 30,
          borderRadius: 15,
        }}
        containerStyle={send_money_style.containerStyle}
      >
        <Fragment>
          <Text
            style={{
              textAlign: 'center',
              fontWeight: '600',
              fontSize: SIZES.large,
            }}
          >
            New Group Name
          </Text>

          <Animation
            Component={
              <View style={send_money_style.topContainer}>
                <View style={global_styles.width}>
                  <View>
                    <App_Text_Input_Bottom_Sheet_Field
                      value={name}
                      handleChangeText={handleGroupName}
                      title="Group Name"
                      placehoder=""
                      maxLenght={10}
                      pasted={false}
                    />
                  </View>
                </View>
              </View>
            }
          />

          <View style={send_money_style.button_bottom}>
            <App_Button
              disable={name.length < 2}
              onPress={onSubmit}
              title={'Add'}
            />
          </View>
        </Fragment>
      </Slide_From_Down_Modal>
    </Fragment>
  );
};

export default Add_Payment_Group_Modal;
