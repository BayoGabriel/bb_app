import { CHICKEN_REPUBLIC_LOGO, SCAN } from '@/assets';
import App_Button from '@/components/ui/buttons/Button';
import App_Text from '@/components/ui/Text';
import { Currency_Formatter } from '@/components/widget/CurrencyFormatter';
import { COLORS } from '@/constants/Colors';
import Body_Container from '@/layouts/Body_Container';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import bulk_transfer_styles from '@/styles/dashboard_styles/dashboard_profile_styles/bulk_transfer_styles';
import { default as React, useEffect, useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';

const Request_Payment_First_view = () => {
  const [timeLeft, setTimeLeft] = useState(180);

  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const m = String(Math.floor(seconds / 60)).padStart(2, '0');
    const s = String(seconds % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <Body_Container
      navTitle="Scan and Pay"
      MainContainer={bulk_transfer_styles.bodyContainer}
      contentStyleWrapper={bulk_transfer_styles.bodyContentWrapper}
      app_bar_main_Styles={bills_first_screen_styles.app_bar_main_Styles}
      children={
        <>
          <View style={{ flex: 1 }}>
            {/* 1st Card */}
            <View style={styles.card}>
              <Image source={CHICKEN_REPUBLIC_LOGO} style={styles.logo} />

              <App_Text title="Chicken Republic, Karu" style={styles.title} />
              <App_Text
                title="Boldswitch Account . 0123456789 . NGN"
                style={styles.subtitle}
              />

              <View style={styles.paymentInfo}>
                <App_Text
                  title="Total Request Amount"
                  style={styles.amountLabel}
                />
                <Currency_Formatter
                  value={5000}
                  currency="₦"
                  textStlyes={[styles.amountValue]}
                />
              </View>
            </View>

            <View style={styles.countdownCard}>
              <Image source={SCAN} style={styles.statusIcon} />
              <App_Text
                title={`Complete Payment within: ${formatTime(timeLeft)}`}
                style={styles.statusText}
              />
            </View>

            <View style={styles.detailsCardAuto}>
              <View style={styles.rowBetween}>
                <App_Text
                  title="Transaction Category"
                  style={styles.leftText}
                />
                <App_Text title="BOLD-TRANSFER" style={styles.rightText} />
              </View>
              <View style={styles.rowBetween}>
                <App_Text title="Amount" style={styles.leftText} />
                <Currency_Formatter
                  value={5000}
                  currency="₦"
                  textStlyes={[styles.rightText]}
                />
              </View>
              <View style={styles.rowBetween}>
                <App_Text title="Receiver’s name" style={styles.leftText} />
                <App_Text
                  title="Chicken Republic, Karu"
                  style={styles.rightText}
                />
              </View>
              <View style={styles.rowBetween}>
                <App_Text title="Account Number" style={styles.leftText} />
                <App_Text title="09012234509" style={styles.rightText} />
              </View>
              <View style={styles.rowBetween}>
                <App_Text title="Fees" style={styles.leftText} />
                <App_Text title="0%" style={styles.rightText} />
              </View>
            </View>

            <View style={styles.divider} />

            {/* <View style={amount_bills_review_modal_builder_styles.containerStyle}> */}
            {/* <Get_Comfirmation_Container
            Image_Icon={Wallet_Icon}
            title={"NGN Wallet"}
            content={`Available: `}
            symbol={currency}
            sepertor={true}
            amount={amount}
            amountAvailable={!amount_value ? `(Insufficient)` : ""}
            Icon={
              <Add_Funds_Toggle
                amountValue={amount_value}
                onAddPress={() => {
                  console.log("Add funds clicked");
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
          /> */}
            {/* </View> */}
            <View style={{ flex: 1 }} />

            {/* Done Button */}
            {/* <View style={styles.buttonWrapper}>
        <App_Button
          style={styles.doneButton}
          titleColor='white'
          title="Pay"
          onPress={() => {}}
        />
      </View>
    </View>
  )
} */}
            <View style={{ flex: 1 }} />
          </View>
        </>
      }
      LowerContent={
        <>
          {/* Done Button */}
          <View style={styles.buttonWrapper}>
            <App_Button
              style={styles.doneButton}
              titleColor="white"
              title="Pay"
              onPress={() => {}}
            />
          </View>
        </>
      }
    />
  );
};

const styles = StyleSheet.create({
  logo: {
    width: 48,
    height: 48,
    marginBottom: 12,
  },
  card: {
    backgroundColor: COLORS.white,
    padding: 16,
    marginVertical: 16,
    marginHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#666666',
    textAlign: 'center',
  },
  paymentInfo: {
    marginTop: 20,
    alignItems: 'center',
  },
  amountLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#666',
    marginBottom: 4,
    textAlign: 'center',
  },
  amountValue: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  countdownCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 12,
  },
  statusIcon: {
    width: 24,
    height: 24,
    marginRight: 8,
  },
  statusText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  detailsCardAuto: {
    padding: 16,
    marginVertical: 16,
    marginHorizontal: 16,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    alignItems: 'flex-start',
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginBottom: 8,
  },
  leftText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
    textAlign: 'left',
  },
  rightText: {
    fontSize: 14,
    color: '#000',
    fontWeight: 'bold',
    textAlign: 'right',
    paddingBottom: 8,
  },
  divider: {
    height: 1,
    backgroundColor: '#ccc',
    width: '90%',
    alignSelf: 'center',
    marginVertical: 16,
  },
  buttonWrapper: {
    marginHorizontal: 16,
    marginBottom: 20,
  },
  doneButton: {
    width: '100%',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primaryBlack,
  },
});

export default Request_Payment_First_view;
