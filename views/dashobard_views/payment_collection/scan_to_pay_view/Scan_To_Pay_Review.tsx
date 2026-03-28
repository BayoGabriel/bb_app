import { CHICKEN_REPUBLIC_LOGO, CLOCk, DANGER, TICK_CIRCLE } from '@/assets';
import App_Text from '@/components/ui/Text';
import App_Button from '@/components/ui/buttons/Button';
import { Currency_Formatter } from '@/components/widget/CurrencyFormatter';
import { COLORS } from '@/constants/Colors';
import { scan_to_pay_review_styles } from '@/styles/dashboard_styles/payment_collection_styles/scan_to_pay_review';
import React, { useEffect, useState } from 'react';
import { Image, Text, View } from 'react-native';

const Scan_To_Pay_Review = () => {
  const [status, setStatus] = useState<'processing' | 'failed' | 'successful'>(
    'processing',
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      // setStatus('failed');
      setStatus('successful');
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  const renderStatusContent = () => {
    if (status === 'processing') {
      return (
        <>
          <Image source={CLOCk} style={scan_to_pay_review_styles.statusIcon} />
          <View style={scan_to_pay_review_styles.headerTextContainer}>
            <App_Text
              title="Payment Processing"
              style={scan_to_pay_review_styles.title}
            />
            <App_Text
              title="Awaiting Payment Confirmation"
              style={scan_to_pay_review_styles.subtitle}
            />
          </View>
        </>
      );
    }

    if (status === 'failed') {
      return (
        <>
          <Image source={DANGER} style={scan_to_pay_review_styles.statusIcon} />
          <View style={scan_to_pay_review_styles.headerTextContainer}>
            <App_Text
              title="Payment Failed"
              style={[
                scan_to_pay_review_styles.title,
                scan_to_pay_review_styles.failed_title,
              ]}
            />
            <App_Text
              title="Payment Unsuccessful"
              style={scan_to_pay_review_styles.subtitle}
            />
          </View>
        </>
      );
    }

    if (status === 'successful') {
      return (
        <>
          <Image
            source={TICK_CIRCLE}
            style={scan_to_pay_review_styles.statusIcon}
          />
          <View style={scan_to_pay_review_styles.headerTextContainer}>
            <App_Text
              title="Payment Successful"
              style={[
                scan_to_pay_review_styles.title,
                scan_to_pay_review_styles.successful_title,
              ]}
            />
            <App_Text
              title="Payment Confirmation"
              style={scan_to_pay_review_styles.subtitle}
            />
          </View>
        </>
      );
    }
  };

  return (
    <View style={{ flex: 1 }}>
      {/* 1st Card */}
      <View style={scan_to_pay_review_styles.card}>
        <View style={scan_to_pay_review_styles.headerRow}>
          <Image
            source={CHICKEN_REPUBLIC_LOGO}
            style={scan_to_pay_review_styles.logo}
          />
          <View style={scan_to_pay_review_styles.headerTextContainer}>
            <App_Text
              title="Chicken Republic, Karu"
              style={scan_to_pay_review_styles.title}
            />
            <App_Text
              title="Boldswitch Account . 0123456789 . NGN"
              style={scan_to_pay_review_styles.subtitle}
            />
          </View>
        </View>

        <View style={scan_to_pay_review_styles.paymentInfo}>
          <App_Text
            title="Total Amount to pay"
            style={scan_to_pay_review_styles.amountLabel}
          />
          <Currency_Formatter
            value={5000}
            currency="₦"
            textStlyes={[scan_to_pay_review_styles.amountValue]}
          />
          <View style={scan_to_pay_review_styles.orderIdTag}>
            <Text style={scan_to_pay_review_styles.orderIdText}>
              Order ID: CHR1234567890123456
            </Text>
          </View>
        </View>
      </View>

      {/* 2nd Card */}
      <View
        style={[
          scan_to_pay_review_styles.card,
          scan_to_pay_review_styles.statusCard,
        ]}
      >
        <View style={scan_to_pay_review_styles.headerRow}>
          {renderStatusContent()}
        </View>
      </View>

      {/* 3rd Card */}
      {status !== 'successful' && (
        <View
          style={[
            scan_to_pay_review_styles.card,
            scan_to_pay_review_styles.detailsCard,
          ]}
        >
          <View style={scan_to_pay_review_styles.rowBetween}>
            <App_Text
              title="Amount"
              style={scan_to_pay_review_styles.leftText}
            />
            <Currency_Formatter
              value={5000}
              currency="₦"
              textStlyes={[scan_to_pay_review_styles.rightText]}
            />
          </View>
          <View style={scan_to_pay_review_styles.rowBetween}>
            <App_Text title="Note" style={scan_to_pay_review_styles.leftText} />
            <App_Text
              title="Groceries"
              style={scan_to_pay_review_styles.rightText}
            />
          </View>
        </View>
      )}

      {status === 'successful' && (
        <View
          style={[
            scan_to_pay_review_styles.card,
            scan_to_pay_review_styles.detailsCardAuto,
          ]}
        >
          <App_Text
            title="Payment Details"
            style={scan_to_pay_review_styles.paymentDetailsHeader}
          />

          <View style={scan_to_pay_review_styles.rowBetween}>
            <App_Text
              title="Payer's Name"
              style={scan_to_pay_review_styles.leftText}
            />
            <App_Text
              title="Thomas Kent"
              style={scan_to_pay_review_styles.rightText}
            />
          </View>
          <View style={scan_to_pay_review_styles.rowBetween}>
            <App_Text
              title="Amount Paid"
              style={scan_to_pay_review_styles.leftText}
            />
            <Currency_Formatter
              value={5000}
              currency="₦"
              textStlyes={[scan_to_pay_review_styles.rightText]}
            />
          </View>
          <View style={scan_to_pay_review_styles.rowBetween}>
            <App_Text
              title="Payment Method"
              style={scan_to_pay_review_styles.leftText}
            />
            <App_Text
              title="Boldswitch Transfer"
              style={scan_to_pay_review_styles.rightText}
            />
          </View>
          <View style={scan_to_pay_review_styles.rowBetween}>
            <App_Text
              title="Date/Time"
              style={scan_to_pay_review_styles.leftText}
            />
            <App_Text
              title="2-11-2023 15:08:34"
              style={scan_to_pay_review_styles.rightText}
            />
          </View>
        </View>
      )}

      {/* === Conditional Buttons === */}
      {status === 'failed' && (
        <View style={scan_to_pay_review_styles.buttonRow}>
          <App_Button
            // style={[styles.buttonHalf, styles.buttonBlack]}
            style={{
              width: '48%',
              paddingVertical: 14,
              borderRadius: 8,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: COLORS.buttonFaintBGColor,
            }}
            title="Cancel"
            titleColor="black"
            onPress={() => {}}
          />
          <App_Button
            style={{
              width: '48%',
              paddingVertical: 14,
              borderRadius: 8,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: COLORS.greyBlue,
            }}
            // style={[styles.buttonHalf, styles.buttonBlack]}
            title="Regenerate Code"
            onPress={() => {}}
          />
        </View>
      )}

      {status === 'successful' && (
        <View style={scan_to_pay_review_styles.buttonRowSingle}>
          <App_Button
            // style={[styles.buttonFull, styles.buttonText]}
            style={{
              paddingVertical: 14,
              borderRadius: 8,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: COLORS.buttonFaintBGColor,
            }}
            titleColor="black"
            title="Done"
            onPress={() => {}}
          />
        </View>
      )}
    </View>
  );
};

export default Scan_To_Pay_Review;
