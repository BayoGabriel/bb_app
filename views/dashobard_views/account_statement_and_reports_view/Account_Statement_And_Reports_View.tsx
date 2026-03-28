import account_statement_model from '@/api/models/dashboard_model/account_statement_and_reports_models/account_statement_model';
import App_Text from '@/components/ui/Text';
import App_Button from '@/components/ui/buttons/Button';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import Body_Container from '@/layouts/Body_Container';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import { scan_to_pay_styles } from '@/styles/dashboard_styles/payment_collection_styles/scan_to_pay_styles';
import { Fragment } from 'react';
import { View } from 'react-native';
import Profile_Multiple_Content_Dropdown from './account_statement_and_reports_view_components/Profile_Multiple_Content_Dropdown';

const Account_Statement_And_Reports_View = () => {
  const { generateStatementRequest, setVisible, content } =
    account_statement_model();

  return (
    <Fragment>
      <Body_Container
        navTitle="Account Statement"
        app_bar_main_Styles={[
          bills_first_screen_styles.app_bar_main_Styles,
          bills_first_screen_styles.app_bar_main_adv_Styles,
        ]}
        MainContainer={bills_first_screen_styles.mainContainer_Style}
        children={
          <View
            style={[
              scan_to_pay_styles.mainContainer,
              { marginTop: 20, gap: 45 },
            ]}
          >
            <View style={{ gap: 10 }}>
              <App_Text
                style={{
                  fontSize: SIZES.xLarge,
                  fontWeight: '700',
                  letterSpacing: 0.2,
                  // lineHeight: SIZES.xLarge + 6,
                  color: COLORS.midnightBlue,
                }}
                title="Account Statement"
              />

              <App_Text
                style={{
                  fontSize: SIZES.miniSmall,
                  fontWeight: '400',
                  color: COLORS.steelBlue,
                }}
                title="Generate account statement for your BoldSwitch App account"
              />
            </View>

            <View style={{ gap: 15 }}>
              <Profile_Multiple_Content_Dropdown
                description="Get Account statement"
                title={content}
                onPress={() => {
                  setVisible(true);
                }}
              />
              <App_Button
                title="Generate"
                disable={!content}
                onPress={() => generateStatementRequest()}
              />
            </View>
          </View>
        }
      />
    </Fragment>
  );
};

export default Account_Statement_And_Reports_View;
