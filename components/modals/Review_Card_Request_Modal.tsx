import { Wallet_Icon } from '@/assets';
import { amount_bills_review_modal_builder_styles } from '@/styles/components_styles/modal_builder_styles/amount_bills_review_modal_builder_styles';
import Issuing_Fee from '@/views/dashobard_views/cards_view/card_first_view/card_first_view_components/Issuing_Fee';
import BottomSheet from '@gorhom/bottom-sheet';
import React, { Fragment, Ref } from 'react';
import { Pressable, View } from 'react-native';
import Add_Funds_Toggle from '../ui/Add_Funds_Toggle';
import App_Button from '../ui/buttons/Button';
import App_Text from '../ui/Text';
import Get_Comfirmation_Container from '../widget/Get_Comfirmation_Container';
import Slide_From_Down_Modal from './Slide_From_Down_Modal';

interface IReviewCardModal {
  reviewVirtualCardRef: Ref<BottomSheet>;
  onDismiss: () => void;
  confirmPaymentToggle: boolean;
  updateToggle: () => void;
}

const Review_Card_Request_Modal = ({
  reviewVirtualCardRef,
  // onSubmit,
  onDismiss,
  confirmPaymentToggle,
  updateToggle,
}: IReviewCardModal) => {
  return (
    <Fragment>
      <Slide_From_Down_Modal
        ref={reviewVirtualCardRef}
        onDismiss={onDismiss}
        size={['60%']}
        indicator_slide={'close'}
        modalStyle={
          amount_bills_review_modal_builder_styles.modal_wrapper_content
        }
      >
        <View
          style={{
            width: '90%',
            // flex: 1,
            display: 'flex',
            marginHorizontal: 'auto',
            gap: 30,
            justifyContent: 'space-between',
            alignContent: 'space-between',
          }}
        >
          <View style={{ gap: 20 }}>
            <App_Text
              title="Review Your Naira Virtual Card Request"
              style={{ textAlign: 'center', color: '#344054', fontSize: 15 }}
            />
            <App_Text
              title="Thank you for choosing our Naira virtual card on the Boldswitch app!
            Before finalizing, please review the details below:"
              style={{ textAlign: 'center', color: '#344054', fontSize: 12 }}
            />
          </View>
          <Issuing_Fee />

          <View style={amount_bills_review_modal_builder_styles.containerStyle}>
            <Get_Comfirmation_Container
              Image_Icon={Wallet_Icon}
              title={'NGN Wallet'}
              content={`Available: `}
              // symbol={currency}
              sepertor={true}
              amount={60}
              amountAvailable={`(Insufficient)`}
              Icon={
                <Add_Funds_Toggle
                  amountValue={60}
                  onAddPress={() => {
                    console.log('Add funds clicked');
                  }}
                  styles={{
                    iconButton:
                      amount_bills_review_modal_builder_styles.iconStyle,
                    iconText:
                      amount_bills_review_modal_builder_styles.iconTextStyle,
                    checkedCircle:
                      amount_bills_review_modal_builder_styles.checkedCircle,
                  }}
                />
              }
            />
          </View>

          <View
            style={{
              flexDirection: 'row',
              gap: 8,
              flexGrow: 1,
            }}
          >
            <Pressable
              style={{
                width: 55,
                height: 28,
                padding: 3,
                backgroundColor: !confirmPaymentToggle ? '#F2F4F7' : '#101828',
                borderRadius: 100,
              }}
              onPress={updateToggle}
            >
              <View
                style={{
                  height: '100%',
                  width: 23,
                  borderRadius: 100,
                  backgroundColor: '#FFFFFF',
                  shadowColor: '#1018280F',
                  shadowOffset: {
                    width: 15,
                    height: 15,
                  },
                  marginLeft: confirmPaymentToggle ? 'auto' : 0,
                  elevation: 15,
                }}
              ></View>
            </Pressable>
            <App_Text
              title='By clicking "Confirm" you agree to proceed with the issuance of
              the virtual card and authorize the deduction of ₦1,000.00 from
              your wallet.'
              style={{
                color: '#344054',
                fontSize: 10,
                flexShrink: 1,
                fontWeight: 'normal',
              }}
            />
          </View>

          <View>
            <App_Button title="Confirm" />
          </View>
        </View>
      </Slide_From_Down_Modal>
    </Fragment>
  );
};

export default Review_Card_Request_Modal;
