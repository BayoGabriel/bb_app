import { Wallet_Icon } from '@/assets';
import { amount_bills_review_modal_builder_styles } from '@/styles/components_styles/modal_builder_styles/amount_bills_review_modal_builder_styles';
import { amount_bills_review_modal_build_type } from '@/types/components_types/modal_type';
import React, { Fragment } from 'react';
import { ScrollView, Text, View } from 'react-native';
import Add_Funds_Toggle from '../ui/Add_Funds_Toggle';
import App_Modal_Button from '../ui/buttons/Modal_Button';
import Cirlce from '../ui/Circle';
import App_Text from '../ui/Text';
import App_Wallet_Amount_Viewer from '../widget/App_Wallet_Amount_Viewer';
import { Currency_Formatter } from '../widget/CurrencyFormatter';
import Get_Comfirmation_Container from '../widget/Get_Comfirmation_Container';
import Review_Row_Item2 from '../widget/Review_Roll_Item2';

const Bulk_Transfer_Modal_Builder = ({
  reviewState,
  onPress,
  buttonDisable,
  buttonLoading,
  fundsChecker,
  mediumFundsChecker,
  image,
  bills,
  amount_value,
  amount,
  icon,
  currency,
  btnTitle,
  totalAmount,
}: amount_bills_review_modal_build_type) => {
  return (
    <Fragment>
      <View style={amount_bills_review_modal_builder_styles.firstRow}>
        {bills ? <>{icon}</> : <Cirlce image={image} />}

        <App_Text
          title="Review"
          style={amount_bills_review_modal_builder_styles.reviewStyle}
        />

        <App_Text
          title={`Please ensure you review and verify your transaction\nbefore proceeding with the payment`}
          style={amount_bills_review_modal_builder_styles.desciptionStyle}
        />
      </View>

      <View style={amount_bills_review_modal_builder_styles.secondRowWrapper}>
        <View style={amount_bills_review_modal_builder_styles.secondRowContent}>
          <Text
            style={
              amount_bills_review_modal_builder_styles.secondRowContentText
            }
          >
            Payment Group
          </Text>

          <View
            style={
              amount_bills_review_modal_builder_styles.secondRowContentView
            }
          >
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={amount_bills_review_modal_builder_styles.secondRow}>
                {reviewState?.map((item: any, key: any) => (
                  <Fragment key={key}>
                    <Review_Row_Item2
                      keyProp={key}
                      title={item?.groupName}
                      state={`${item?.accounts?.reduce(
                        (acc: number, account: any) => acc + account?.amount,
                        0,
                      )}`}
                      currency={'₦'}
                      num={true}
                      numTitle={item?.accounts?.length}
                      green={item?.green}
                      red={item?.red}
                      styles={{
                        row: amount_bills_review_modal_builder_styles.secondInnerRow,
                        titleWrapper:
                          amount_bills_review_modal_builder_styles.secondInnerRowTitleStyleWrapper,
                        titleText:
                          amount_bills_review_modal_builder_styles.secondInnerRow2TitleStyle,
                        descriptionWrapper:
                          amount_bills_review_modal_builder_styles.secondInnerRowDesciptionStyleWrapper,
                        descriptionText:
                          amount_bills_review_modal_builder_styles.secondInnerRowDesciptionStyle,

                        indicatorWrapper:
                          amount_bills_review_modal_builder_styles.indicatorWrapper,
                      }}
                    />
                  </Fragment>
                ))}
              </View>
            </ScrollView>
          </View>
        </View>

        <View style={amount_bills_review_modal_builder_styles.totalWrapper}>
          <Text
            style={amount_bills_review_modal_builder_styles.totalWrapperTitle}
          >
            Total Amount
          </Text>

          {/* <Text style={styles.totalWrapperTitleContent}>{totalAmount}</Text> */}
          <Currency_Formatter
            value={totalAmount}
            currency={currency}
            textStlyes={
              amount_bills_review_modal_builder_styles.totalWrapperTitleContent
            }
          />
        </View>
      </View>

      {fundsChecker && (
        <View style={amount_bills_review_modal_builder_styles.containerStyle}>
          <Get_Comfirmation_Container
            Image_Icon={Wallet_Icon}
            title={'NGN Wallet'}
            content={`Available: `}
            symbol={currency}
            sepertor={true}
            amount={amount}
            amountAvailable={!amount_value ? `(Insufficient)` : ''}
            Icon={
              <Add_Funds_Toggle
                amountValue={amount_value}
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
      )}

      {mediumFundsChecker && <App_Wallet_Amount_Viewer amount={amount} />}

      {/* fourth */}
      <View style={{ width: '100%' }}>
        <App_Modal_Button
          title={btnTitle || 'Pay'}
          onPress={onPress}
          disable={buttonDisable}
          loading={buttonLoading}
          width={'100%'}
          style={{ borderWidth: 2 }}
        />
      </View>
    </Fragment>
  );
};

export default Bulk_Transfer_Modal_Builder;
